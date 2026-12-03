# Phases A, B, C — model, regenerate, rebuild

Read when Phase P has passed.

## Phase A + B — one delegation to CAIP Composer

Brief CAIP Composer with the state node id and the change: "add a `page` block to this existing
`state` node — `template: blank`, `action: preview`, `id` and `name` set — leaving
`transitions`, `start` and `auth` untouched; the validation must come back clean; then
regenerate the client and build". Use the template and action the project's other Form
Designer states use when there are any; another template (`quick-search`, `detail-form`, `ai`)
only when the user asks for that scaffold.

When it returns, confirm the regeneration took:
- the state's `.state.html` renders `<caep-page` and has only the `start`, `pageContent` and
  `end` custom zones;
- `client/codegen-migration-report.md` has no unresolved entry for this state.

A `<custom:ui>` zone that survived means the `page` block did not take: back to Phase A. Never
delete the zone by hand.

`$delegates` reaches the page through `provideLocalFormScriptContext` in the state's generated
`stateProviders` zone; `$commands` and `$navigation` are registered for every form in
`app.config.ts`. Check the first is there after Phase B; never add it by hand.

## Phase C — rebuild in the designer

1. Run the bridge readiness protocol (`references/capture-and-preflight.md`) yourself, now,
   even if another state connected earlier in this run.
2. Delegate to the **caep-ng-form-designer** agent. The brief carries:
   - that the state's `page` is set and the designer is open on it, with the route;
   - the full content of `page-spec.md`, not a paraphrase;
   - "a port, not a redesign: keep structure and content, translated as the caep-ng-form-designer
     skill's UI-Kit port reference says";
   - "reconnect logic through `$delegates`, `$commands` / `$navigation` and the form's
     translations, never new services; take every i18n value from all the locale files of
     `client/public/assets/i18n/`";
   - the `§REQ:` ids of the spec, to cite in the form's functions that implement them.
3. Its report lists elements, variables, functions and backend calls: keep it for the
   browser check (caip-form-designer-states).

A failure the designer reports that is not a bridge problem goes back to it with the specific
item. A bridge that will not come up after the protocol: Phase R.
