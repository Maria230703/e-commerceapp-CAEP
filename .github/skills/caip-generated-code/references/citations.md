# Requirement citations

A requirement reference exists only as `§REQ:<id>`, the marker attached to the id. An
id-shaped token without it is not a reference.

- C#: `/// Requirements: §REQ:ORDR-CNTN-7X4MQK.` in the member's XML doc.
- TypeScript: `Requirements: §REQ:ORDR-CNTN-7X4MQK.` in the JSDoc.

Code and tests cite only requirements, never C4 nodes, EventStorm boards, documents, tickets
or URLs. A link to analysis material belongs on the requirement: add it there through the tools.

By strategy: NoOverwrite in the member's doc comment; Merge as a comment inside the custom
zone (`// Requirements: §REQ:...`); Inject outside the zones.

The citation must sit on the code generated from the scenario's `@c4-primary` node:

| `@c4-primary` | Where the citation goes |
|---|---|
| operation (endpoint) | inside that endpoint's custom zone in the controller |
| method or domain service | the doc of the service member that realizes the scenario |
| client scenario state | the state or activity that realizes it |
| entity, DTO, mapping | the nearest realizer above (service method, endpoint) |
| container | none; coverage in code and tests is enough |

Extra citations on collaborators are welcome; citing only away from the primary is a defect.

Wiring and data shapes do not cite: DTOs, entities, enums, interfaces, mapping profiles,
routes, delegates, index and landing files, bootstrap, migrations, authorization wiring,
Overwrite files, empty stubs. A stub cites as soon as it gets real logic.

## Traceability check

Before reporting a requirement done, run from the project root
`node scripts/check-traceability.mjs --feature <feature>`, where `<feature>` is the feature's
path relative to `codegen/model/` without `.feature` (e.g. `sales/orders`); a bare name
matches every feature whose path contains it. It checks
that every requirement is cited in code and in tests, that every citation resolves, the
anchoring on `@c4-primary`, and logic without citations.

- Errors: the task is not done.
- Warnings: fix them, or justify each one in the report.
- NOT STARTED: a feature with no citation at all, expected for work not begun.

Quote its summary line in the report. When either script is missing, the command
`CAEP: Sync AI Instructions` restores it.
