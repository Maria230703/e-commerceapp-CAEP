# Development identity: what the CAIP Cockpit impersonates

In development the VS Code extension injects the CAIP Cockpit into the running page. Its
Security section lets a developer act as another tenant, user, set of roles or claim without
provisioning an identity per combination. The cockpit knows nothing about the application's
security: it reads the descriptor below. Without it, nobody can switch identity from the panel.

## The descriptor: `window.__caip.devAuth`

Published and announced by development builds only:

```ts
window.__caip = { ...window.__caip, devAuth: descriptor };
window.dispatchEvent(new CustomEvent('caip:devauth'));
```

```ts
interface IDevAuthDescriptor {
  readonly title?: string;              // a getter
  summary?: () => string;               // one line: who you currently are
  sections: IDevAuthSection[];
  commit?: () => void;                  // makes staged changes take effect (a reload)
}

interface IDevAuthSection {
  id: string;                           // stable: saved situations are keyed by it
  readonly label: string;               // a getter
  kind?: 'select' | 'multi' | 'claims' | 'env';   // 'select' when omitted
  hint?: () => string;                  // one line under the control
  options?: () => Array<{ value: string; label: string }> | Promise<…>;  // select | multi
  value?: () => string | undefined;     // select
  select?: (value: string | undefined) => void;
  values?: () => readonly string[];     // multi
  selectMany?: (values: readonly string[]) => void;
  claims?: () => readonly { name: string; value: string }[];             // claims
  setClaims?: (claims: readonly { name: string; value: string }[]) => void;
  env?: () => readonly { name: string; value: string }[];                // env
  setEnv?: (variables: readonly { name: string; value: string }[]) => void;
  suggestions?: () => Array<string | { value: string; label?: string }>; // claims | env
}
```

### Kinds

- **`select`**: one choice from a catalogue (tenant, user, resource).
- **`multi`**: checkboxes. **Roles go here**, so any combination can be exercised without
  inventing a user for it. Consider authenticating with a credential that grants no role and
  publishing no user picker: the ticked roles are then exactly what is granted.
- **`claims`**: free `name` / `value` rows, turned into claims by the backend: the missing,
  malformed or extra claim is the case worth trying.
- **`env`**: surrogate environment variables replacing build-time settings (a flag off, an
  endpoint moved, a limit lowered). Apply them in the application initializer, before anything
  reads them, and say so in the console: an application on simulated configuration must never
  look like one on its own.

### Declare your claims

The cockpit already suggests the registered JWT and OpenID Connect claim names and the .NET
role and name URIs. It cannot know the application's own claims: the tenant reads are scoped
to, the resource work is attributed to, whatever a policy matches. Declare them through
`suggestions()` of the `claims` section, taken from where they live (the options class, the
configuration section, the constant the handler reads), never from a list retyped by hand.
Suggestions never close the list: the editor stays free text.

## What reaches the backend

The client turns the selection into headers; each service's development authentication shim
turns them into claims at authentication time, so everything downstream reads trusted claims:

| Header | Carries |
| --- | --- |
| `Authorization: Basic …` | the impersonated user of the development catalogue |
| `X-Impersonate-Tenant-Code` | the tenant to act in |
| `X-Impersonate-Resource-Id` | the resource to be bound to |
| `X-Impersonate-Roles` | extra roles, comma separated |
| `X-Impersonate-Claims` | extra claims, percent-encoded `name=value` pairs joined by `;` |

1. **Development only.** Outside Development every impersonation header is ignored, at
   authentication time: authorization never derives from request input.
2. **Every service, identically.** The header reading lives in one helper shared by every
   service's shim (in the .NET applications, `DevIdentityImpersonation`). A role the catalogue
   already grants is never emitted twice. With Keycloak there is no Basic shim: the headers are
   an extra step of the claims transformation ([backend.md](backend.md)).
3. **A role is a claim named `role` whose value is the role**, one claim per role: never a claim
   named after the role, never a role in `name`.
4. **The client policy engine gets them too** (`devIdentityClaims`): otherwise the client's own
   guards deny what the backend grants.

Before the first endpoint of a service the web app calls goes to browser verification (tests use
their own identities, so they cannot see this): every identity the client can log in with exists
in that service's development catalogue, and the endpoint's policy exists in every runtime
policy catalogue that must resolve it.

## Staging

Every edit in the panel is staged and applied on Apply or when the menu closes; then the cockpit
calls `commit()` once. **Setters only record**; the reload belongs in `commit()`. A setter that
reloads makes a multi-section change pass through identities nobody asked for, and only the
first survives.

## Labels are getters

The descriptor is built in the application initializer, before the translation dictionary
arrives: a label translated there stays the raw key. Make every label a getter:

```ts
{ id: 'tenant', get label(): string { return locale.translate('devAuth.tenant'); }, … }
```

The cockpit reads the getter when it draws, which can still be early: announce the descriptor
again (`caip:devauth`) from the i18n loader when the dictionary lands. Not from
`ApplicationRef.whenStable()`: an application that polls is never stable. Tell-tale: raw labels
above translated hints.

## Saved situations

The cockpit saves the whole panel under a name and exports the collection to
`.caep/dev-profiles.json`, meant to be committed. Sections are restored by `id`: renaming one
loses it in every saved situation.

## Checklist for an application

- a development identity catalogue, one line per user on what it is for;
- a `select` section per axis the application scopes by;
- a `multi` section with every role the catalogue knows, carried as `role=<role>` claims;
- a `claims` section whose `suggestions()` name the claims the application reads;
- an `env` section whose suggestions come from the build's settings object;
- `commit()` reloading once, setters that only record;
- getters for every label, and the re-announce from the i18n loader;
- the headers honoured by every service, Development only.
