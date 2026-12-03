# Service: L3 components

The service's database, its Keycloak and bus interactions and its sidecar are L2 decisions
(`system.md`). Containers connected to the service appear here as external nodes: wire them
to the components they call.

## Components

Requirements come first; these are the defaults. Create every L3 node, in this order, before
drilling into any of them.

| # | Node | Create when | Count | Connect to |
|---|---|---|---|---|
| 1 | `data` | always, unless the service is a pure proxy with no entities | 1 | — |
| 2 | `contracts` | always | 1+, by namespace or domain boundary | another `contracts` whose DTOs it uses |
| 3 | `mappings` | DTOs are mapped to entities | 1 | `contracts` and `data` (mandatory) |
| 4 | `dependency` | business logic, use-case orchestration or a technical integration | 1+, one scope each | `contracts` |
| 5 | `controller` | the service has writes (POST, PUT, DELETE) | 1+, by scope or entity | `contracts`, `dependency` |
| 6 | `graphql` | the service exposes reads | 1+, by capability | `contracts` |
| 7 | `web-socket-hub` | the service pushes real-time events to clients | 1+, by capability | `contracts` |
| 8 | `messaging` | async communication with other services (prerequisites in `system.md`, Event bus) | 1+, by workflow | `contracts` only if a message field uses a DTO |
| 9 | `identity` | see *Identity* below | 0 or 1 | none |
| 10 | `datasources` | a web-app page reads records through a datasource (`quick-search`) | 1+, by domain | `contracts` and `graphql` (mandatory), `controller` for getById/save |

- No `repository` node at L3: repositories are L4 of `data`, reached by service methods
  without an edge. No `abstract-component`.
- A web-app datasource is built here, never in the web application.

## Connections: what they grant

An edge `A → B` lets the children of A reference the children of B. Only `mappings → contracts`
and `mappings → data` (and `datasources → contracts`,
`datasources → graphql`) are mandatory; create the others when a
child needs the reference. An L4 reference that does not resolve means a missing edge here.

| Edge | Children of A can reference |
|---|---|
| `mappings → contracts` / `→ data` | DTOs / entities, in mapping profiles |
| `controller → contracts` | DTOs, in operation parameters |
| `controller → dependency` | service methods, from operations |
| `dependency → contracts` | DTOs, in method parameters |
| `graphql → contracts` | DTOs, in query and mutation parameters |
| `web-socket-hub → contracts` | DTOs, in hub operations |
| `messaging → contracts` | DTOs, as message field types |
| `contracts → contracts` | DTOs of the other contracts node |
| `datasources → contracts` | `dtoType: entity` DTOs, as `datasource.dto` |
| `datasources → graphql` / `→ controller` | queries, as `search` / HTTP operations, as `getById` and `save` |

## Dependency scopes

Each `dependency` has exactly one `scope`: `Domain` (business rules, no I/O), `Application`
(use-case orchestration of repositories, domain and infrastructure services) or
`Infrastructure` (email, storage, cache, external APIs). A service that orchestrates and
holds rules is two dependencies. Several dependencies may share a scope when their
responsibilities differ.

## Reads, writes and DTOs

- **CQRS by default**: writes are controller operations, reads are GraphQL queries. Another
  pattern only when a requirement asks for it; record the trade-off.
- Filtering, sorting and paging come from the GraphQL library: no entities, DTOs or parameters
  for them unless a requirement asks.
- No request/response envelope DTOs: a controller operation generates them from its
  parameters. `contracts` holds business contracts only: query results, event payloads,
  shared types, datasource records.

## Identity

Create it only when the service has the Keycloak interaction **and** a requirement reads the
current user id, the tenant or a caller claim. At most one, no edges, no L4. A requirement that
needs the caller in a service without the interaction is an L2 gap.

- `userId.type`: the token subject; keep `uuid` unless the identity provider differs. Never
  repeat the user id as a claim.
- `tenantId` (`{ type, key }`): multi-tenant services only; `key` is the token claim holding
  the tenant. It goes with `multitenancy` on the service and `isTenantEntity` on its entities.
- `claims[]`: only the attributes a requirement reads. `name` is the PascalCase domain name,
  `key` the claim name exactly as in the token. Standard keys: `email`, `preferred_username`,
  `name`, `given_name`, `family_name`; any other key needs a Keycloak protocol mapper: report
  it. `isOptional` only when a requirement accepts a caller without it. Roles are not claims.

## authPolicies

`false` public, `true` any authenticated user, a list: every listed realm role is required.

- Each name is a Keycloak realm role, the same string the web application checks. No spaces;
  renaming one breaks every user already assigned it. Report the roles to create.
- On a `controller`, every operation inherits it. On an operation (controller or GraphQL) it
  adds a stricter rule and never relaxes the controller's: a public endpoint in a protected
  controller means splitting the controller.
- A list is AND. "Managers or auditors" is a dedicated role both groups receive.
- On entities, DTOs and fields: only to hide a field of a type exposed through GraphQL, with a
  policy name already used on an operation of the same service. Never endpoint protection.
- On a `web-socket-hub` it becomes `[Authorize]` on the hub class and guards the connection; an
  operation's policy is added to the class too, so it guards the whole hub. Pushes only some
  users may receive go in a separate hub.

## CRUD of an entity: the decisions

- Data that lives in an existing external database is `entityType: table`: ask first, it is
  not a CRUD on a table of this system.
- Ask which service holds it only when several services exist and none is selected.
- A datasource also needs getById (GET) and save in the `controller`.
