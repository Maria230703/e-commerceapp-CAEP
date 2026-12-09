# Porting page logic

Read while translating the TypeScript side of a UI-Kit page (model class, signals, methods,
services, navigation, lifecycle, i18n) into types, variables, parameters, functions and scripts.
The workflow is in `references/uikit-port.md`.

## The model class becomes one type and one variable

Do this before creating any element: the `caep-form-group` and every input's `field` depend on it.

1. Open the model class the page binds (the type of the signal, or the `[model]` of the
   `caep-form-control` tags).
2. `createType` named after the class, with every property: TypeScript `string`, `number`,
   `boolean`, `Date`/`DateOnly` map to `string`, `number` (or `integer`), `boolean`, `date`.
   Nested objects and arrays are inlined (`references/types-variables.md`).
3. `createVariable` of type `object` with `ref` to that type and `initialValue` taken from the
   object the page constructs (`new UserRegistration({...})`).
4. A host DTO instead of a local class: read it with `listAvailableTypeNames` and
   `getTypeSchema`, never invent its fields (`references/dto-binding.md`).

```
createType      UserRegistration { firstName, lastName, email, birthDate: date, acceptTerms: boolean }
createVariable  user          object  ref UserRegistration  initialValue { firstName: '', ... }
createVariable  isSubmitting  boolean false                 <- page state, not payload
createFunction  resetForm     void    "$variables.user = { firstName: '', ... }; $variables.isSubmitting = false;"
createFunction  onSubmit      async void
```

## TypeScript to form

| In the page | In the form |
|---|---|
| `signal(x)` / field outside the model | `createVariable` with the matching primitive type |
| list feeding a select, combo or `@for` | `array` variable with `ref` to the item type and `initialValue` |
| `computed(() => ...)`, `{{ expression }}` | `setPropertyScript` returning the variables it reads, or `$functions.f($variables.a, $variables.b)` with them as arguments |
| class method | `createFunction` with the same name; set `isAsync` and `returnType` truthfully: `saveForm` compiles the bodies and a wrong signature fails the save |
| `(clicked)="onSave()"` | `setEventScript`: `return $functions.onSave();`; with payload `return $functions.onChanged($event);` |
| `ngOnInit` | `init` event of the `caep-page`, one line calling a function |
| `@Input()`, route and query params | `createParameter`, read as `$parameters.<name>`; `ngOnChanges` becomes the page's `parametersChanged` event |
| `@Output()`, `ngOnDestroy`, subscriptions, RxJS pipelines, `effect()` | open point |
| injected service | only through a symbol the host registers: `listScriptContextSymbols`, then `getScriptContextSymbolShape` for its real members, called by that exact name (`$delegates...`); otherwise open point |
| `HttpClient` call | `fetch` inside an async function; no HTTP client in scripts |
| `Router.navigate`, `NavigationService` | `$navigation.navigate({ state: '<state>', routeParams: [id] })` when the host registers `$navigation`; else open point |
| `@Command` methods, command manager | `$commands`, when the host registers it |
| toasts, confirms, dialogs | `$services.messageService` / `dialogService` (`references/services.md`) |
| `@ViewChild` calls (`grid.refresh()`) | `$getComponent('<element id>').refresh()` |
| `translate('key')` feeding a property | `setPropertyI18nKey` on that property (`references/i18n.md`); a script's return value is not translated |
| a translated text built in code | `$i18n.get(key, params)` inside the script or function |

Keys already in the page (`{{ 'x.y' | i18n }}`) are kept: create them with the same name and the
values of the application dictionary, then link them; never inline the translated string.

## Script symbols

- Everywhere: `$variables`, `$functions`, `$parameters`, `$services`, `$utils`, `$i18n`,
  `$getComponent`, plus the host symbols listed by `listScriptContextSymbols`.
- Event scripts: `$event`. Property scripts: `$value`.
- Inside a repeater: `$item.value.<prop>`, `$item.index`, `$item.parent`.
- Grid cell templates: `$template.value.rowData`.
- Inside a `caep-form-group`: `$formGroup` (`valid`, `invalid`, `pending` re-run the scripts that
  read them). Inside a `caep-dialog`: `$dialog`. In a custom validator: `$formControl`.
- Functions receive none of the per-element symbols: pass `$event`, `$item`, `$formGroup` as
  arguments.

## Refresh pitfalls in ported logic

- A property script refreshes only on paths written in its own body; a `computed` that calls a
  helper becomes a function taking the variables as arguments (`references/types-variables.md`).
- Paths match exactly: `$variables.user` refreshes when `user` is reassigned, not when an input
  edits `user.email`; a script that follows the typing names `$variables.user.email`.
- Arrays are not observed: a method that `push`es, `splice`s or `sort`s in place becomes a
  function that reassigns (`$variables.items = [...$variables.items, item]`).
- Bind a repeater to a top-level variable (`$variables.orders`), never to a list nested in
  another variable (`$variables.customer.orders`): reassigning `customer` never matches it.

## Custom and cross-field validators

A custom Angular validator becomes a `custom` entry of `setValidators` with
`params: { name: '<errorKey>', script: '<body>' }`. The body receives the input's control as
`$formControl`, may read `$variables`, and returns `true` (valid), `false` (shows the entry's
`message`) or a string (shown instead); returning nothing counts as invalid. Validators are keyed
by name: one `custom` per element.

A cross-field rule ("confirmPassword equals password", "end after start") is one `custom` on the
dependent field: `return $formControl.value === $variables.user.password;`. It runs only when
its own field changes, like an Angular control validator. A validator whose logic lives in an
injected service is an open point.

The submit gate tests `$formGroup.valid`, never `invalid`: a custom validator is asynchronous
and the group is `pending` (neither) while it runs. A button outside the group has no
`$formGroup`.
