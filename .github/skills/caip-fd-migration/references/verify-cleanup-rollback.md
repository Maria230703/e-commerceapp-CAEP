# Phases D, E, R — verify, clean up, roll back

## Phase D — Verify

```bash
node .github/skills/caip-fd-migration/scripts/fd-verify-migration.mjs <app>.<domain>.<scenario>.<state>
node scripts/check-traceability.mjs --feature <scenario-or-feature-substring>
```

The verify script checks that the state renders `<caep-page>`; that the form exists, parses and
is healthy (unique element names, zone flags, `$script:` references, grid template columns);
that nothing the capture recorded is missing (components, i18n keys, §REQ citations — only when
`.caep-fd-migration/<slug>/` exists); and what is left over (unused scripts and variables,
UI-Kit imports in the state's custom zones, global i18n keys no longer used).

Errors block completion. Warnings and infos go in the report, each marked intentional or not
(a deliberately dropped `noFormDesignerEquivalent` component, for example).

`node scripts/check-inject-zones.mjs` then reports
`[diff-decreased-custom] …/<state>.state.html — <custom:ui> open 1→0, close 1→0 vs HEAD`. That is
the expected zone swap of a migration: do not suppress it and do not restore the zone. Confirm
instead that the `.state.html` contains `<caep-page` and the `start`, `pageContent`, `end` zones;
`<custom:ui>` gone with no `<caep-page>` is a real loss: Phase R.

## Phase E — Cleanup (after D is clean or its warnings are accepted)

Pass on the exact items the verify script printed, never a summary:
- **You**: remove the unused `@caep/ng-ui-kit` imports from the state's `.ts` (a Merge file:
  edit inside its custom zones only) and delete the orphaned i18n keys from every
  `client/public/assets/i18n/*.json`; the script already checked nothing else uses them.
- **caep-ng-form-designer agent**: delete the unreferenced scripts and variables of the form.

Run `fd-verify-migration.mjs <slug>` again and confirm the items are gone. Keep
`.caep-fd-migration/<slug>/` until the user has checked the page.

## Phase R — Rollback (A/B ran, C cannot finish)

The page is broken now: the shell points at a form that does not exist. Restore, do not finish
by hand.

1. Copy `original.state.html` and `original.state.ts` from `.caep-fd-migration/<slug>/` back to
   the state folder (`meta.json` has the paths); `git diff` on the two files must show nothing
   against HEAD.
2. Delegate to CAIP Composer: remove the `page` block from the state node, regenerate and build.
3. Keep `.caep-fd-migration/<slug>/` until a retry succeeds.
