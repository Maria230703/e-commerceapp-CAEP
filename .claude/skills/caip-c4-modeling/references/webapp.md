# Web application: L3 structure and L4 scenarios

The container and its interactions (persons, gateway or services, Keycloak) are L2 decisions
(`system.md`). External nodes at L3 are its L2 neighbours plus every service behind the
gateway (`WebApp → ApiGateway → Service` shows the service even without a direct edge). Use
them, never recreate them. A service you need and do not find is an L2 gap.

## Where a need is modeled

| The need | Node |
|---|---|
| spans several business areas | `application` |
| one business area | `domain` |
| one user journey or use case | `scenario` |
| one step or page of a journey | `state` (L4 of the scenario) |
| a pure presentation transformation (formatting, labels, computed display values) | `view-transformer` |
| reusable Angular logic or state, injected as a service | `application-service` |
| restricting which routes can be entered, left or matched | `route-guard` |

## L3 rules

- `application`, `domain` and `scenario` are flat siblings, never nested. Belonging is an
  edge: `application → domain` (each domain has exactly one application), `domain → scenario`
  (each scenario has exactly one domain). At least one scenario per domain.
- Names carry no `Application`, `Domain` or `Scenario` suffix.
- No `abstract-component`.
- **Service connections.** Each external service is connected from at most one L3 node: the
  closest common ancestor of everything that needs it. Visibility flows down: a service
  connected to an application is visible to its domains and their scenarios. When a new node
  needs a service a sibling already connects, move that edge up to their common ancestor: never
  a new application or service to avoid the move.
- **Datasources.** A state's `page.datasource` offers only datasources of services connected
  from its scenario, that scenario's domain or that domain's application. A missing
  datasource is built in the service (`service-l3.md`, `service-l4-api.md`), never here.
- Complete the L3 connections before drilling into a scenario.

## Leaf nodes

`view-transformer`, `application-service` and `route-guard` have no L4. Each is nested in the
narrowest node that covers its consumers: one scenario, then their domain, their application,
or the web application itself. The parent only decides where the file lands and which routes
or providers register it; registration is generated. Name each one for what it does, without
the suffix codegen adds (`CurrencyDisplay`, `Cart`, `RequireOwner`).

- **`view-transformer`**: presentation only, never business logic, validation, aggregation or
  data fetching. `pure: true` unless a reason, written in the description, needs `false`.
- **`application-service`** `scope`: `root` for an app-wide singleton; `any` for one instance
  per lazy-loaded boundary; `default` for an instance provided at its parent's boundary.
- **`route-guard`** `pattern`: `activate` blocks entering the route; `activateChild` entering any
  child route; `deactivate` leaving it (unsaved changes); `match` matching it at all (a
  feature flag). The parent is the narrowest node whose routes must be restricted.

## L4: the states of a scenario

- **Start state.** Exactly one state named `start` with `start: true`, created first, with one
  transition to the first real state. Routing redirects to the literal name `start`.
- **State names** are kebab-case.
- **Forward transitions only.** Every state can go `back()`: never model the mirrored
  `B → A` of an `A → B`. A reverse transition exists only when going back must land on a
  different state than the origin. A state without transitions is valid.
- **Transition names** are kebab-case and unique per source state. Each becomes a method of the
  source state's Activity (`product-detail` → `productDetail()`): renaming one breaks callers.
  Scenario edges carry no description.
- **Route parameters** are modelled on the transition: a state reached to show one item (a detail
  reached with its id) gets a required `routeParams` entry on every transition reaching it. Query
  parameters are not modelled; the state declares and reads them in code.
- Renaming a scenario, domain or application changes its URL, its folder and its class names:
  report it as a change with effect on existing code.
- **`auth`** on the scenario protects its entry route: `true` for the default policy, or an
  object with `resource` and `redirectUri`. `auth` on a state alone does not protect the entry.
- **`page`** only when explicitly required. It needs `id`, `name` and `template`; `quick-search`
  also needs `datasource`. Omit `action` unless the user names a mode (the default is
  `preview`); never infer it from a state name or the template.
- `template: blank` enables the form designer for that state's page.
- A state with a `page` needs Nexus at L2 (`system.md`): add it when the system has none.
