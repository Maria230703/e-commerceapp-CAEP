# Authentication in a .NET service

## Generated with the Keycloak interaction

| Concern | Where | What is there |
|---|---|---|
| Scheme | `App.cs`, `--inject:AUTHENTICATION--`, called from `AddCaepServices()` | `AddKeycloakJwtBearer("keycloak", realm, …)`: `Audience = Keycloak:Audience`, authority `<baseUrl>/realms/<realm>`, plus the policies |
| Base URL | `Identity/KeycloakOptions.cs` (Merge) | `GetBaseUrl`: env `ConnectionStrings__keycloak` (Aspire, docker-compose) first, then `Keycloak:BaseUrl` |
| Middleware | `Program.cs`, `--inject:AUTHENTICATION--` | `UseAuthentication()` before `UseAuthorization()` |
| Settings | `appsettings.Development.json` (NoOverwrite) | `Keycloak`: `BaseUrl`, `Realm` (kebab-case system name), `Audience` (kebab-case service namespace), `PublicClientId` (`<realm>-spa`) |
| Realm | `_keycloak/realms/<realm>-realm.json` (Overwrite), only with `enableRealmImport` | realm, public client `<realm>-spa`, one audience mapper per connected service, user `guest`/`guest`, **no roles** |

- The realm roles named by `authPolicies` are created and assigned in the Keycloak admin console,
  never in the realm file. Keycloak imports the file only when the realm does not exist yet, and
  the data volume keeps it.
- With `enableRealmImport: false` nothing creates the realm: report what to create in Keycloak,
  as the file would: realm `<realm>`; public client `<realm>-spa` with standard flow and direct
  access grants, redirect URIs `http://localhost:<web app port>/*`, each service's
  `http://localhost:<port>/swagger/oauth2-redirect.html` and
  `http://localhost:20000/oauth2-redirect.html`, web origins the web app and
  `http://localhost:20000`; on that client one audience mapper per connected service, valued
  with its `Keycloak:Audience`; then users and roles.
- Running outside Aspire and docker, `Keycloak:BaseUrl` is generated as `https://localhost:`
  without a port: set `http://localhost:<Keycloak node port>` in the settings file.
- Aspire admin credentials live in the `custom:keycloakParameters` zone of the AppHost
  `Program.cs`.

## Realm roles to role claims

Keycloak puts realm roles in the `realm_access.roles` JSON claim, which ASP.NET Core does not
read: without a mapping every generated `RequireRole` policy answers 403. Write the mapping in a
new helper file of your own, e.g. `Identity/KeycloakClaimsExtensions.cs`:

- `PostConfigure<JwtBearerOptions>("keycloak", …)`: `RoleClaimType = "role"` (the shared
  constant), `NameClaimType = "preferred_username"`;
- an `IClaimsTransformation` that adds one `role` claim per entry of `realm_access.roles`,
  idempotent (it can run more than once per request), skipping unauthenticated principals;
- register it in `Program.cs` as its own statement after the generated
  `builder.AddCaepServices()…;` chain, outside every inject zone.

Any other JWT option (clock skew, issuers, events, `MapInboundClaims`) uses the same
`PostConfigure` in your helper; `AddKeycloakAuthentication()` is never edited. Client roles
(`resource_access.<client>.roles`) are mapped the same way, only when a scenario needs them.

Development impersonation ([dev-identity.md](dev-identity.md)) is an extra step of the same
transformation: inject `IHttpContextAccessor` and `IHostEnvironment`, return before reading any
header outside Development, read the headers through the helper shared by every service, add
roles as `role` claims and the other claims under their own names.

## Reading the caller

- A parameter with `binding: fromClaim` is resolved from the principal by the generated
  controller and never exposed by the client delegates: do not read it again. It fits a value
  that scopes one operation (tenant, owner); its `claim` must equal the `key` on the identity
  node.
- With an `identity` node, application and domain services read the user id, the tenant and the
  claims only through `I<Service>IdentityProfile`: no `HttpContext.User`, no token parsing, no
  calls to Keycloak. Controllers do not read it.
- Without an `identity` node: inject `IHttpContextAccessor` in the service and read
  `HttpContext.User`.
- A claim the token lacks is a Keycloak mapper to add, not a value to invent.

## The identity profile

Generated in `Identity/` (Merge; your code only in `custom:USING`, `custom:CONSTRUCTOR`,
`custom:CLAIMS`):

| File | Content |
|---|---|
| `<Service>ClaimTypes.cs` | `const string <Name> = "<key>"` per claim, `TenantId` with a tenant |
| `I<Service>IdentityProfile.cs` | `: IIdentityProfile<TUserId>` (+ `ITenantProfile<TTenantId>`), one get-only property per claim, nullable when optional |
| `<Service>IdentityProfile.cs` | class **`<Service>ClaimsIdentityProfile`** (file name ≠ class name) : `ClaimsIdentityProfile<TUserId>` |

Registration: `AddIdentityProfile<…>()` in `--inject:IDENTITY_PROFILE--`, scoped, also
resolvable as `IIdentityProfile<TUserId>` and `ITenantProfile<TTenantId>`; it clears
`JwtSecurityTokenHandler.DefaultInboundClaimTypeMap`. `uuid` → `Guid`, `string` → `string`,
`integer` → `int`.

Base class `CodeArchitects.Platform.Application.Identity.ClaimsIdentityProfile<TUserId>`:
`IsAuthenticated` (the only member that does not throw for an anonymous caller), `UserId` from
`sub` (`protected virtual string UserIdClaimType`), `protected ClaimsPrincipal? Claims`,
`GetClaim(type)` and `GetRequiredClaim(type)`, which throw `AuthenticationException` when the
caller is anonymous (the second also when the claim is missing).

- Read the profile inside the request (it is scoped), never in a constructor or a singleton.
- Never catch its `AuthenticationException` to go on anonymously: a missing caller or required
  claim is a 401.
- Derived values (full name, a flag) go in `custom:CLAIMS` of both the interface and the class.
- A tenant entity of a service with `data.multitenancy` is scoped through `ITenantProfile`:
  never filter by tenant by hand nor take the tenant id from a request parameter.
- The generated getter of an optional `string` claim still uses `GetRequiredClaim` and throws:
  read it through your own `GetClaim(...)` accessor in `custom:CLAIMS` and report the generator
  defect.
- `AuthenticationException` on `UserId` or a claim with a valid token: the JWT handler may still
  rename `sub`, `email` to the `ClaimTypes.*` URIs; set `MapInboundClaims = false` in your
  `PostConfigure`. Otherwise a Keycloak mapper does not emit the claim, or `userId.type` does not
  match the `sub` value.

## Tests

- Unit and service tests mock `I<Service>IdentityProfile`; cover the caller's-own-data path, a
  missing optional claim and the `AuthenticationException` path the requirement states.
- Integration tests of a protected service need a test authentication scheme in the fixture,
  issuing `sub`, the roles the scenario requires and every claim key it reads, with raw names
  (`email`, not `ClaimTypes.Email`).
- Test the code you wrote: the claims transformation (roles mapped, idempotent, no
  `realm_access`, impersonation only in Development) and your accessors in `custom:CLAIMS`.

## The first endpoint the web app calls

Integration tests use their own identities, so check before browser verification:

- the endpoint's policy is a realm role that exists and is assigned to the test user;
- realm roles reach the principal as `role` claims, and impersonation goes through the same
  transformation;
- the service has its audience mapper in the realm (missing: 401 with every test green);
- every claim key of `<Service>ClaimTypes` the endpoint reads is emitted by a Keycloak mapper.
