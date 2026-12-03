# Entity tracking

Tracking is for a whole object graph that comes back from the client: each node says whether it
is new, edited, deleted or untouched, and one `UpdateAsync` on the root writes it all. Plain
CRUD needs none of it.

```
client TrackableEntity DTO      trackingState travels as a number on each node
        ▼
server DTO : ITrackable         TrackingState property
        ▼  DTO → entity mapping with .PreserveTracking()
ITrackingContext (scoped)       object reference → TrackingState
        ▼
repo.UpdateAsync(root)          walks the graph and writes each node by its state
```

## The states

| Value | Server `TrackingState` (`CodeArchitects.Platform.Data.Tracking`) | Client `ObjectState` (`@caep/change-tracker`) |
|---|---|---|
| 0 | `Detached`: left alone | `Detached` |
| 1 | `Unchanged` | `Unchanged` |
| 2 | `Added` | `Added` |
| 4 | `Modified` | `Modified` |
| 8 | `Removed` | `Deleted` |

The numbers travel on the wire, so the different name of `8` is harmless: do not remap it.
`Detached` is also what the context returns for an object it has never seen, which is why a
broken chain produces silence instead of an error.

## What codegen gives a trackable DTO

`isTrackable: true` on the DTO node in the model generates:

- the server DTO (Overwrite) implementing `ITrackable` with a `TrackingState` property;
- the client DTO extending `TrackableEntity<TKey>`, which serializes `trackingState`;
- on the reverse mapping (`reverse: true` on the mapping node), `.PreserveTracking()` on the
  DTO → entity configuration of the profile (Merge):

```csharp
_config.NewConfig<Dto.Products.Product, Domain.Model.Product>().PreserveTracking()
  // <custom:mapFromProductToProduct>
  // </custom:mapFromProductToProduct>
  ;
```

A missing `.PreserveTracking()` or a DTO without `TrackingState` means the model lacks
`isTrackable` or the reverse mapping: fix the model and regenerate.

## Server: four conditions

1. **The DTO implements `ITrackable`.**
2. **The DTO → entity mapping calls `PreserveTracking()`** (`CodeArchitects.Platform.Data.Mapster`
   or `.AutoMapper`). It copies each source node's state into `ITrackingContext`, keyed by the
   destination object. The Mapster overload without arguments resolves the context from the
   mapping's service provider, so `IMapper` must be `ServiceMapper` (what the generated
   `AddMapster()` registers); a plain `Mapper` throws `Unable to resolve ITrackingContext`.
   Outside DI use `.PreserveTracking(trackingContext)`.
3. **The repository receives the very instances the mapper produced.** The context is keyed by
   reference and scoped to the request: re-mapping, cloning or rebuilding an entity in between
   drops every state to `Detached`.
4. **The root operation drives the root.** `UpdateAsync(root)` treats the root as modified and
   reads the children's states.

Setting states by hand (tests, graphs built on the server):

```csharp
_trackingContext.SetTrackingState(newLine, TrackingState.Added);
_trackingContext.SetTrackingState(goneLine, TrackingState.Removed);
await _orderRepo.UpdateAsync(order, cancellationToken);
```

`SetTrackingState(obj, TrackingState.Detached)` removes the entry. `TrackableExtensions.Map`,
`MapList` and `MapArray` carry the state in hand-written mapping functions.

## What each state does

The legal states depend on how the node is reached from the root. Both providers check the
dependent side first.

| Node reached through | `Added` | `Modified` | `Removed` | `Unchanged` | `Detached` |
|---|---|---|---|---|---|
| `aggregate` (owned child) | insert | update | delete | skip | skip |
| `associate`, navigation on the side holding the FK (`Product.Category` with `CategoryId` on Product) | relink | throws | throws | **throws** | skip |
| `associate`, navigation on the principal side (`Category.Products`) | link | throws | unlink: clears the FK, the row survives | skip | skip |
| many-to-many | insert junction row | throws | delete junction row | skip | skip |

On the FK-holding side only `Added` (point to this one instead) and `Detached` (leave the link
alone) pass: a client that marks an untouched parent reference `Unchanged` still throws. The
second and third rows are the same association seen from opposite ends, so the answer depends on
which entity `UpdateAsync` was called on.

An illegal combination raises `InvalidTrackingStateException(entityTypeName, state)`: that state
is meaningless for how that entity is reached. The fix is either the model (`associate` where
`aggregate` was meant, or the reverse) or the client (`Modified` sent where `Added` or `Removed`
was meant). Across aggregates `Removed` unlinks; deleting the entity is a `RemoveAsync` on its own
repository.

## Client contract

`TrackableEntity` moves an attached entity to `Modified` when a property changes and attaches
items pushed into a tracked array as `Added`. Two duties stay with the code:

- `attach()` freshly deserialized entities before the user edits them: a `Detached` entity stays
  `Detached` when edited, and the server ignores it;
- `acceptChanges()` after a successful save, or the next save repeats the work.

The full client API is in the `caep-change-tracker` skill.

## Symptoms

| Symptom | Cause |
|---|---|
| Root updated, children ignored | `PreserveTracking()` missing, so every child is `Detached` |
| `Unable to resolve ITrackingContext` | `IMapper` is not `ServiceMapper`, or mapping outside DI |
| `InvalidTrackingStateException` naming a parent or lookup entity | FK-holding side: send `Detached` or `Added`, edit that entity through its own repository |
| States right in the controller, gone in the repository | entity re-mapped or cloned in between |
| Deleting a child across aggregates only clears its FK | expected: `Removed` unlinks |
| Client sends `trackingState: 0` everywhere | entities never `attach()`ed |
| Second save repeats the first one's inserts | `acceptChanges()` not called |

## Testing

Tracking bugs compile. Test with an integration test on the real provider: seed the graph,
resolve `ITrackingContext` from the scope, set the states, call the repository, and assert on the
rows read back from the database, not on the objects in memory.
