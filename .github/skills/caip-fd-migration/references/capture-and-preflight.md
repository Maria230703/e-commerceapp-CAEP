# Phase 0 — Capture, and Phase P — Preflight

Read before touching the model. Phase A is the point of no return: it deletes the UI-Kit markup.

## Phase 0 — Capture (always, even for a simple page)

`node .github/skills/caip-fd-migration/scripts/fd-capture-page.mjs <app>.<domain>.<scenario>.<state>`
writes `.caep-fd-migration/<slug>/`:

| File | Use |
|---|---|
| `page-spec.md` | the fidelity contract: UI-Kit tags, zones, control flow, bindings, handlers, reactive members, delegate and navigation calls, i18n keys with every locale value, §REQ citations. It is the brief of Phase C, verbatim. |
| `original.state.html` / `.ts` / `.scss` | the full source before the migration: exact CSS and conditions; Phase R restores from it |
| `original.state.custom.ts` | the `.ts` without inject zones: the hand-written logic to re-home |
| `i18n.json`, `meta.json` | read by the verify script |

Read `page-spec.md` yourself: it tells you whether the migration is small (a few static
components) or large (grids, scripts, delegate calls, many keys), and what to tell the user.

## Phase P — Preflight (all three must pass before Phase A)

1. **The Form Designer server is configured**: `caipListTools` shows the
   `caep-mcp-ng-form-designer` tools. If not, stop.
2. **The application answers.** Start it with `caipToolsStartApplication` when it does not;
   its answer decides.
3. **The bridge has a live page**: the readiness protocol below.

A running dev server does not mean a connected bridge.

## Bridge readiness protocol

The designer's bridge holds one browser slot. It connects only while a browser is mounting the
`<caep-page>` of that exact state in `edit` or `preview`; a connection for one state says
nothing about another. Run the protocol in Phase P and again before **every** Phase C hand-off.

Never wait with a bare `sleep`: wait by reading what you wait for, each read bounded, with a
deadline measured by the terminal clock (`date +%s`) from the moment you open the designer.

`<route>` is the URL `caipC4ModelerOpenFormDesigner` opens:
`http://localhost:<port>/<app>/<domain>/<scenario>/<state>`, kebab-case, `<port>` the web
application's (default 4200).

1. **The route serves the current bundle.** After a regeneration (Phase B always is one), wait
   for the rebuild: when you started the client with `caipVscodeStartProcess`, poll
   `caipVscodeReadProcessOutput` until a bundle-complete line, or ~5 s of quiet with no error.
   Otherwise probe once:
   `curl -s -o /dev/null -w '%{http_code}' --max-time 30 --retry 6 --retry-delay 5 --retry-all-errors <route>`
   (terminal timeout ≥ 60 s). Anything but `200`: the server is the blocker, report it.
2. **Open, then prove it.** `caipC4ModelerOpenFormDesigner({ scenarioStateId })` (with
   `routeParams` for a detail state), then a program that calls `readSessionContext`. Any
   object, `{}` included, means connected. Only an error (`No browser connected`) or a timeout
   is a failure.
3. **Recheck, bounded.** On failure, alternate the route probe and `readSessionContext`; stop at
   the first success, after 5 probes, or ~75 s after the open. Do not re-open inside this loop.
   A failed route probe ends it: the server is the blocker.
4. **One fresh open.** Still failing: open once more, then at most 2 probes within ~30 s.
5. **Stop.** Report the exact last error text, say that the page is untouched (Phase P) or that
   you go to Phase R (Phase C after A/B), and ask the user to make sure a browser tab is open and
   focused on the designer before retrying. Do not run the protocol again unchanged.

## A new page starts blank

Opened through `caipC4ModelerOpenFormDesigner`, a state whose form file does not exist yet
starts from an in-memory form with a single `caep-page` root; the first `saveForm` writes the
file. That is the normal start of Phase C. A "form not found" **error** instead means the
designer is not attached to this state in embedded mode: re-open once, then stop.
