---
name: CAEP View Transformer Pipes — Implementation Rules
description: >-
  How to implement Angular pipes generated respect codegen zones, and follow Angular pure-pipe best practices (deterministic `transform`, no side effects, no heavy logic). Use whenever editing a `*.pipe.ts` file.
applyTo: "**/*.pipe.ts"
---

# View Transformer Pipes — Implementation Rules

## 1. Respect the codegen zones

Every generated pipe carries a header declaring its generation strategy (see `caip-generation-strategies.instructions.md`). Read it before editing — do not assume. In the common case (Merge strategy), your code goes ONLY inside the `<custom:...>` zone(s) around the `transform()` body; the `@Pipe({...})` decorator, class declaration, and `PipeTransform` implementation shell are generator-owned.

## 2. Angular pipe best practices (mandatory)

| Rule | Detail |
|---|---|
| Pure & deterministic | `transform(value, ...args)` must return the same output for the same inputs, every time. No reliance on hidden mutable state, `Date.now()`, `Math.random()`, or ambient globals. |
| No side effects | Never perform HTTP calls, navigation, writes to services/stores/localStorage, or start timers/subscriptions inside `transform()`. |
| No heavy computation | Pipes run on every applicable change-detection cycle. Keep the transform cheap; delegate expensive work (aggregation, sorting large collections) to a memoized service/selector upstream, and pass the already-computed value in. |
| Respect `pure` | The `pure` flag is set on the C4 node (default `true`). Never flip it to `impure` in the generated `@Pipe` decorator to "fix" a staleness bug — that's a modeling smell. |
| No business logic | Validation, authorization checks, and data-fetching belong in a service or domain layer, never in a pipe. |
| i18n | If the transformed output is user-visible text, route it through `I18nService`/`I18nPipe` conventions (see `caep-ng-i18n`) rather than hardcoding strings. |

## 3. Using a pipe

Import and apply it like any Angular pipe (`| pipeName:arg1:arg2`) in templates whose generation strategy allows edits (Merge custom UI zones). Do not re-implement its logic elsewhere — if the existing pipe doesn't cover a new case, extend its `transform()` custom zone (if the pipe file is yours to edit).
