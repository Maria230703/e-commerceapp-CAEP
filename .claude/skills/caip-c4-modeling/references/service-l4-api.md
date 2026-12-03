# Service L4: methods, operations, hubs, messages, datasources

Common to every parameter and member:

- A model type is a DTO from a connected `contracts` node, never an entity
  (`TaskStatusDto deriveTaskStatus(...)`, not `TaskStatus`). Scalars, ids included, stay
  primitives; a custom identifier type is `uuid`.
- `generationMode` on operations: `default` (server and client) when both consume it,
  `server` for internal behaviour, `client` only for an explicit client projection. Never
  `default` without a consumer on both sides.
- `authPolicies`: see `service-l3.md`.

## Methods (`dependency`)

- One method per use case, named by intent (`registerCustomer`), never by mechanics.
- Parameter `direction`: `in` for caller input, `retval` for the primary result, `out` only for
  extra outputs. Prefer one `retval`; many `out` parameters mean a missing response DTO.

## Controller operations (`controller`)

- Parameters bind from the query on GET and DELETE, from the body on POST, PUT and PATCH. Set
  `binding` only to override that; never a body on GET.
- Parameter direction drives the generated envelopes: in, request; out, response; in-out,
  both. Never model the envelopes as DTOs.
- Required parameters before optional ones. No `CancellationToken` parameter.
- `version` (needs `useVersioning` on the service) and versioning in general only when a
  requirement asks. `routeName` overrides the route segment, which is the operation name.
- Changing `method`, `version` or `routeName` breaks every existing client.
- `disableActionResult` (bare response instead of `ActionResult<Response>`) and
  `disableContextAttach` (no HttpContext metadata on delegate calls) only for a concrete need.

## GraphQL operations (`graphql`)

- A query changes nothing; a mutation changes state. Mixed intent: split the operation.
- A query whose output is an array (`out`, `isArray: true`) gets paging, filtering, sorting and
  projection on by default; turn one off only when asked. Never DTOs or input parameters for
  them unless a requirement asks.
- One `graphql` node per capability; split a node that mixes unrelated ones.

## WebSocket hub operations (`web-socket-hub`)

- An operation is a subscription: an event the server pushes, with one intent and one payload
  shape. Request/response belongs to controllers or GraphQL.
- Split an operation when subscribers need different payloads. Event names are stable and
  unique in the hub: renaming breaks subscribers.

## Messages and handlers (`messaging`)

Prerequisites (bus, both interactions, sidecar): `system.md`, Event bus.

| Service | Messaging node | Message | Handler |
|---|---|---|---|
| sender | yes | yes | never |
| receiver | yes | yes, same name and fields | yes |

- A message exchanged between services is declared in **both**, independently: no
  cross-service reference, each service generates on its own.
- A handler names its messages in `messages[].name`, matching the local message name exactly:
  matching is by name, so names are workflow-specific (`OrderPlaced`, not `Event`).
- One messaging node per workflow.
- The message is the payload contract: a DTO only when a field must be typed as one.
- `metadata`: set an explicit `bus` and `topic` when the service has several buses or a
  non-default topic.
- Handler `result`: omit for fire-and-forget; list the result types for a response; per entry
  for a handler of several messages.

## Datasources (`datasources`)

A datasource binds one entity DTO to the operations a web-app page uses. Every reference is
chosen among the children of the nodes `datasources` connects to: when a value is not offered,
fix the edge or the operation shape, never the datasource.

| Property | Required | Selectable when |
|---|---|---|
| `dto` | yes | `dtoType: entity` DTO of a connected `contracts` |
| `operations.search` | yes | GraphQL query with `usePaging`, `useSorting`, `useFiltering` all true, no inputs, one array output of type `dto` |
| `operations.getById` | when the page opens one record | HTTP GET with one `uuid` or `string` input and one output of type `dto` |
| `operations.save` | when the page persists records | HTTP POST with one input of type `dto` and no outputs |
| `fields` | no | fields of `dto`, plus inherited `id`, `createdAt`, `entityVersion` unless `noInheritance` |
| `sort` | for a deterministic initial order | `{ field, direction }` list |
| `pageSize` | when the page needs a specific size | number |

Model the DTO, the query and the HTTP operations first, shaped as above. An operation with
exactly one eligible candidate is filled in automatically.
