# SignalR hubs on the backend

## Generated files

| File | Strategy | Content |
|---|---|---|
| `Hubs/I<Hub>Hub.cs` | Overwrite | `JoinGroup`, `LeaveGroup` and one method per `web-socket-operation` |
| `Hubs/<Operation>Params.cs`, `JoinGroupParams.cs`, `LeaveGroupParams.cs` | Overwrite | one params class per operation; `{ GroupId }` for the group calls |
| `Hubs/<Hub>Hub.cs` | Inject or Merge | the hub class, below |
| `tests/<Micro>.IntegrationTests/Hubs/<Hub>HubTests.cs` | NoOverwrite | `public class <Hub>HubTests : HubTestFixture<<Hub>Hub, I<Hub>Hub> { }` |

**A new operation can break the build.** The interface is regenerated in full, but an
Inject-strategy hub class keeps your code and gains no method for the new operation: the project
fails with "does not implement interface member". After every model change to the hub, compare
the interface with the class and add the missing methods outside the inject zones. In a Merge
hub, the stubs are generated and your code goes in the custom zones.

## The hub class

```csharp
[HubEndpoint("hub/ca/shoppingcenter/warehouse/shipment-tracking/shipmentTrackingHub")]
public class ShipmentTrackingHub : Hub<IShipmentTrackingHub>, IShipmentTrackingHub
{
  // --inject:SERVICES--
  private readonly IHubContext<ShipmentTrackingHub, IShipmentTrackingHub> _context;
  // --inject:SERVICES--

  public ShipmentTrackingHub(IHubContext<ShipmentTrackingHub, IShipmentTrackingHub> context)
  {
    _context = context;
  }

  // Client → server calls: complete as generated.
  public Task JoinGroup(JoinGroupParams @params) =>
    _context.Groups.AddToGroupAsync(Context.ConnectionId, @params.GroupId);
  public Task LeaveGroup(LeaveGroupParams @params) =>
    _context.Groups.RemoveFromGroupAsync(Context.ConnectionId, @params.GroupId);

  // Server → client push, one per operation: the generated body broadcasts to everyone.
  public Task ShipmentStatusChanged(ShipmentStatusChangedParams @params) =>
    _context.Clients.All.ShipmentStatusChanged(@params);
}
```

The class implements its interface directly, so an operation can be invoked through
`I<Hub>Hub` from DI or a test, without a client connection. Extra dependencies: fields after
the closing `SERVICES` marker, constructor parameters after the `context` one.

## Delivery scope

The generated `Clients.All` keeps the project compiling; it is not necessarily what the
requirement asks. Choose from the scenario:

| Requirement | Body |
|---|---|
| every connected user | `_context.Clients.All.<Operation>(@params)` |
| clients following an entity | `_context.Clients.Group(groupId).<Operation>(@params)`; clients opt in with `JoinGroup` using the same id |
| everyone but the sender | `_context.Clients.AllExcept(Context.ConnectionId)…`, only inside the hub |
| one known user | `_context.Clients.User(userId)…`, needs an `IUserIdProvider` |

`JoinGroup` takes a client-supplied `GroupId`: when membership must be restricted, add the
check before `AddToGroupAsync`, outside the zones. `[Authorize]` on the hub class comes from
`authPolicies` on the hub node and its operations: set it in the model, never by hand.

## Triggering a push

The real trigger is a service reacting to a state change, not the hub itself.

- **Same project as the hub** (a service in the host project): inject
  `IHubContext<<Hub>Hub, I<Hub>Hub>` and call `_hub.Clients.….<Operation>(…)`.
- **Code in a `…Domain` project**, which must not reference SignalR: define a port next to the
  domain code and implement it as an adapter in the host project, registered as a singleton
  (`IHubContext` is one):

```csharp
// Domain: no SignalR dependency
public interface IShipmentNotifier { Task NotifyStatusChangedAsync(ShipmentSnapshot snapshot); }

// Host project, Hubs/
public class SignalRShipmentNotifier(IHubContext<ShipmentTrackingHub, IShipmentTrackingHub> hub) : IShipmentNotifier
{
  public Task NotifyStatusChangedAsync(ShipmentSnapshot snapshot) =>
    hub.Clients.Group(snapshot.ShipmentId).ShipmentStatusChanged(
      new ShipmentStatusChangedParams { Snapshot = snapshot.Adapt<Dto.Products.ShipmentSnapshot>() });
}

builder.Services.AddSingleton<IShipmentNotifier, SignalRShipmentNotifier>();
```

## Hub tests

`HubTestFixture<TConcreteHub, THub>` runs the hub on an in-memory test server:

| Member | Use |
|---|---|
| `Connection` (`HubConnection`) | a real client connection to the hub endpoint; `await Connection.StartAsync()` first |
| `Hub` (`THub`) | the server-side hub from DI: call an operation to simulate a push |
| `Subscribe<T>(methodName, callback)` | a client handler; the returned subscription's `WaitMessageAsync(timeout?)` waits (1 s default) and throws `TimeoutException` when nothing arrives |

```csharp
[Fact]
public async Task ShipmentStatusChanged_Reaches_Clients_In_The_Group()
{
  await Connection.StartAsync();
  await Connection.InvokeAsync(nameof(IShipmentTrackingHub.JoinGroup), new JoinGroupParams { GroupId = "s-1" });
  ShipmentStatusChangedParams received = null;
  var subscription = Subscribe<ShipmentStatusChangedParams>(
    nameof(IShipmentTrackingHub.ShipmentStatusChanged), p => received = p);

  await Hub.ShipmentStatusChanged(new ShipmentStatusChangedParams { Snapshot = new ShipmentSnapshot { ShipmentId = "s-1" } });
  await subscription.WaitMessageAsync();

  received.Snapshot.ShipmentId.Should().Be("s-1");
}
```

- At least one test per operation, covering its delivery scope. Asserting that a client did
  not receive a message: expect `WaitMessageAsync` to throw.
- When the trigger lives in a service or a notifier, unit-test it with a mocked `IHubContext`
  or port; the hub test proves the transport (group join and leave, payload shape).
- A group push that reaches everyone: the body still says `Clients.All`, or the client joined
  with a different id.
