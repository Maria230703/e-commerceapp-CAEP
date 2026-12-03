# System: L1 context and L2 containers

## L1

- Create the internal software system first: the first system is marked internal, every
  other one external.
- When the internal system has no `namespace`, ask before creating L1 nodes: set one
  (`Company.Domain`), proceed without, or use `MyCompany.MyDomain`.
- A microservice namespace always resolves to `<system namespace>.<ServiceName>`. Never write
  the system namespace into a service: the service inherits it.

## L2 rules

Inside the system, the persons and external systems connected to it at L1 appear as external
nodes: connect them, never recreate them.

- **One web application per system.** Separate UI areas (client portal, back-office) are
  applications inside it at L3, never more web-application containers.
- **People reach the system only through the web application.** Every person that uses the
  system connects to it, never to the gateway, a service or Keycloak.
- **Prefer more services to fewer.** Each bounded domain gets its own service: a set of
  entities with its own lifecycle and rules (a catalog, a user's personal lists, orders,
  payments). Keep two areas in one service only when their entities cannot change apart.
- **One database per service.** Two services never connect to the same database.
- No `abstract-container`.
- **Sidecar** off, unless the service has an interaction to a message bus or a state store, or
  the user asks for it.
- **Orchestration provider**: `aspire` unless the user names another.
- Load balancers, firewalls, Kubernetes and managed runtimes are deployment concerns, never
  L2 nodes: see `deployment.md`.

## Supporting containers: when each one is needed

| Container | Needed when | How many |
|---|---|---|
| `ApiGateway` (gateway, proxy `envoy` unless told otherwise) | more than one service; optional with one | one |
| `Keycloak` (authentication, provider `keycloak`) | login, a current user, roles or protected APIs | one; codegen supports no second |
| Event bus (message bus, e.g. `OnboardingEventBus`) | services react to each other's events | one |
| `Nexus` (nexus) | a web application has `visualDesign` on, or any of its states has a `page` | one, shared by every web application |

When a trigger disappears (no container points to Keycloak, no service uses the bus, no visual design and no page left), report
that the container is no longer needed; never delete it in passing.

### API gateway

- `WebApp → ApiGateway`, and one `ApiGateway → ServiceX` per service the UI reaches, described
  by the API surface it routes (`routes /clients/* to ClientProfile`). With a gateway
  the web application never calls a service directly.
- The gateway never points to Keycloak (the modeler refuses it): it forwards the
  `Authorization` header unchanged.

### Keycloak

Authentication is switched on by interactions: only the containers that point to Keycloak
are configured.

- **`WebApp → Keycloak`**: login in the client (Keycloak provider, bearer-token interceptor,
  `AuthenticationService`, silent SSO page).
- **`ServiceX → Keycloak`**: JWT validation in that service. Connect every service the web
  application reaches (through the gateway or directly) and every service with `authPolicies`.
  Services reached only by the bus or by other back-end services stay out. Ask when unclear.
- **L3 depends on it**: `authPolicies` and an `identity` node are valid only in a service with
  this interaction. A missing interaction is added here; the policy is never dropped.
- **Ask before creating it**: should a test user be created automatically?
  Yes: `enableRealmImport: true` (codegen generates the realm, the public SPA client, one
  audience mapper per connected service and the user `guest`/`guest`). No: `false`, and
  nobody can log in until realm, SPA client, mappers and users are created by hand; say so in
  the question. Never change the flag of an existing Keycloak without asking again.
- No database for Keycloak and no edges out of it.
- Report the `enableRealmImport` choice, the connected services, and the realm roles the
  `authPolicies` require: the generated realm creates no roles.

### Event bus

- One edge `ServiceX → bus` per participating service: it means publish and subscribe, so no
  reverse edge. Its description lists the events published and subscribed
  (`publishes OrderPlaced; subscribes to PaymentConfirmed`).
- No edge between two services that talk only through the bus.
- A `messaging` node at L3 needs: the bus, the interaction to it from **both** the sender and
  the receiver, and neither service with `sidecar: false`. A gap is fixed here first.

### Synchronous calls between services

`Caller → Called` (`invokes [HTTP]` or `[gRPC]`, with why and what). Inside the called
service at L3 the caller appears as an external node: connect it to the controllers it calls.

### Nexus

- With a gateway: `ApiGateway → Nexus`. Without one: Nexus with no edges; never add a gateway
  only to reach it. The web application never points to Nexus; Nexus points to nothing.
- No database for Nexus.
- The first `page` given to a state, while modeling a web application, brings you back here
  to add Nexus if the system has none.
