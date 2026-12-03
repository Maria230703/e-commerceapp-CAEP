# Authentication in the Angular client

## Generated with the Keycloak interaction

| Concern | Where (all Merge) | What is there |
|---|---|---|
| Provider | `src/app/app.config.ts` | `provideKeycloak` from `environment.keycloak`; zones `custom:keycloakConfig`, `custom:keycloakInitOptions` |
| Login mode | same | `onLoad: 'check-sso'` when the web app has applications (anonymous landing, explicit login), `'login-required'` otherwise |
| Bearer token | same | `includeBearerTokenInterceptor` matching `^${environment.api}(/.*)?$`: only calls to the API base URL carry the token |
| Auth state | `src/app/services/authentication.service.ts` | signal-backed `isAuthenticated`, `currentUser`, observables `isAuthenticated$`, `currentUser$`, `login()`, `logout()` (back to `window.location.origin`), `updateFromKeycloak()` on Keycloak events |
| Settings | `src/environments/environment*.ts` | `keycloak: { url, realm: '<realm>', clientId: '<realm>-spa' }` and a `custom:keycloak` zone |

`public/silent-check-sso.html` must stay served at the root for `check-sso`.

## Rules

- `AuthenticationService` is the one entry point: nothing else injects `Keycloak` or
  `KEYCLOAK_EVENT_SIGNAL`. Never add a second `provideKeycloak`, a token interceptor of your own
  or another `provideHttpClient`.
- keycloak-js keeps the tokens in memory: never put them in storage, logs or the page.
- A protected page needs a modelled route guard; without one, ask for it in the model.
- Role checks in the UI go through the policy engine (`caep-ng-policy-engine`), with `role` as
  claim type, never a template condition on a role string.

## Extending `AuthenticationService`

Zones: `imports`, `fields`, `constructorParameters`, `effectBody`, `constructorBody`,
`isAuthenticated`, `currentUser`, `login`, `logout`, `updateFromKeycloak`, `methods`.

| Need | How |
|---|---|
| Roles | a `signal<string[]>` in `fields`, set in `updateFromKeycloak` from `this.keycloak.tokenParsed?.['realm_access']?.['roles'] ?? []`, a `hasRole(role)` in `methods` |
| Profile data | read `tokenParsed` (`email`, `name`, the claim keys of the service's identity node) into signals in `updateFromKeycloak` |
| Token for a non-HTTP channel | in `methods`: `await this.keycloak.updateToken(30); return this.keycloak.token;`, never cached |
| Account page | `this.keycloak.accountManagement()` |

The role names are the backend policy names. The policy engine gets the roles this service
exposes; the cockpit's `devAuth` descriptor lists the same roles.

## Protected routes

Inside the guard's `custom:implementation` zone (imports in `custom:imports`; the guard is
registered by the generator):

```ts
const authentication = inject(AuthenticationService);
if (authentication.isAuthenticated) return true;
authentication.login();
return false;
```

Backend `authPolicies` generate nothing in the client: a page restricted like a backend
operation repeats the same role names, all of them required.

## Options

- `custom:keycloakInitOptions`: `pkceMethod`, `checkLoginIframe`, `enableLogging`…
- The token for another origin (a SignalR host elsewhere): in `custom:providersStart` provide
  `INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG` with both conditions, the generated one first. Never
  send it to a third-party origin.
- `url`, `realm` and `clientId` are generated outside `custom:keycloak` and cannot be overridden
  from it (TS1117). The generated `url` is `https://localhost:<port>` while the development
  Keycloak may serve HTTP only: when the login redirect fails with a connection or TLS error,
  report the mismatch as a generator issue instead of editing the value.

## Symptoms

| Symptom | Cause |
|---|---|
| 401 from the API while logged in | backend audience or base URL ([backend.md](backend.md)), never a reason to attach the token by hand |
| "Invalid redirect_uri" | the app runs on a port the `<realm>-spa` client does not list: fix it in Keycloak |
| Logout lands on an error | the origin is not a valid post-logout redirect URI of the client |
