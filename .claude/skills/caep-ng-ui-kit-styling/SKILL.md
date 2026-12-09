---
name: caep-ng-ui-kit-styling
description: >
  Operational skill to refine CAEP UI with anti-error rules: Rules with IDs,
  reusable procedures, code-verified gotchas, and clear defaults for
  width/height 100%, h-layout wrap, and full-size card/section.
---

# CAEP UI Kit Styling Skill

## Rules

| ID | Rule |
|---|---|
| **R1** | **No duplicate warnings:** each warning appears in one place only (Rules or Gotchas). Cite IDs in steps. |
| **R2** | **Source of truth:** use only facts verified in the UI Kit code of this repo. |
| **R3** | **Component API first:** use `spacing`, `grow`, `wrap`, `fullSize` first; use custom CSS only when no component property exists. |
| **R4** | **Fill intentionally:** use `width/height:100%` only if the parent has real size or a correct `grow` zone. |
| **R5** | **Default first:** use an explicit default; switch to alternatives only with concrete reason. |
| **R6** | **Visual density:** avoid oversized containers and accidental whitespace > 30%. |
| **R7** | **Single hierarchy:** keep one clear visual priority per page (KPI, chart, grid, form). |
| **R8** | **Actions clarity:** global actions in header/toolbar, local actions in card or grid row. |
| **R9** | **Responsive discipline:** validate desktop/tablet/mobile with consistent rules. |
| **R10** | **Hard i18n rule:** no hard-coded user-facing strings. |
| **R11** | **Column root fill:** in dashboard/list rows with `caep-column`, the first visual block must declare full width if host full-width is not guaranteed by the kit. |
| **R12** | **Page wrapper card:** full-screen demo pages use ONE `caep-card [fullSize]="true"` as root container: banner in `#header`, all page content in card body. NEVER create an empty card just for banner and place content outside. |
| **R13** | **Counter in column:** `caep-counter` inside `caep-column` ALWAYS requires `[style]="{ width: '100%', display: 'block' }"` (see G9). Never omit it. |
| **R14** | **Inner cards width:** secondary cards inside `caep-column` must have `[style]="{ width: '100%' }"`; add `height: '100%'` only when vertical alignment with adjacent cards in same row is needed. |
| **R15** | **Input container width:** `caep-field` has **no default `width`**. Every field must receive an explicit width — via `[style]="{ width: '100%' }"` directly, or by being placed inside a sized container (`caep-column`, `caep-h-layout`, `caep-v-layout`). An input inside an unsized field collapses to minimum content width regardless of surrounding layout. |

## Gotchas (High Value)

- **G1** `caep-card` has `fullSize` default `false`; to fill parent use `[fullSize]="true"`.
- **G2** `caep-section` has `fullSize` default `true`.
- **G3** `caep-h-layout` has base `width:100%`; `caep-v-layout` has base `height:100%`.
- **G4** `caep-chart` uses `width="100%"` and `height="100%"`; rendering issues are usually missing parent height.
- **G5** `caep-grid` requires defined parent height to use vertical space effectively.
- **G6** `caep-select` has internal label `min-width`; narrow columns can compress layout.
- **G7** `text-input`, `combo`, `number-input`, `text-area` have full-size internals, but host may be `inline-flex`: size from container (`caep-field` + layout/column). `caep-field` itself has no default width — see R15, G15.
- **G8** In form-designer metadata, key `centertHorizontalAlignment` may exist (historical typo).
- **G9** `caep-counter` host is `display:inline-block`: inside `caep-column` it stays compact until `width:100%` or `display:block` + `width:100%`.
- **G10** `caep-card` can fill a column but a child inside `.p-card-content` may still stay narrow: in full-size bodies use wrapper `width:100%` or `flex:1 1 100%`.
- **G11** `caep-v-layout` has `height:100%` but not `width:100%` by default: do not assume horizontal fill in data-heavy cards.
- **G12** Inside `caep-v-layout`, children in `center` zone are in a flex column with default `align-items:start`: list/card rows stay shrink-to-content until they get `width:100%`.
- **G13** A `caep-card` used only to project `#header` (banner) with no body content appears empty/collapsed: page content MUST be in the same card body.
- **G14** `caep-card` inside `caep-column` has host that does not force `width:100%`: always use `[style]="{ width: '100%' }"` or equivalent host CSS.
- **G15** `caep-field` has **no default `width`** (unlike `caep-h-layout` which is `width:100%` by default). An input placed inside an unsized field renders at minimum content width, ignoring the surrounding layout. Always set `[style]="{ width: '100%' }"` on `caep-field`, or ensure the field is inside a `caep-column` / sized layout zone that provides explicit width.

## Quick Reference

| Component | Default sizing behavior | When to force 100% | When NOT to force |
|---|---|---|---|
| `caep-h-layout` | `width:100%` | almost never, use `grow` | avoid random full-height |
| `caep-v-layout` | `height:100%` | when parent does not extend width | avoid full-height in compact cards |
| `caep-card` | auto, `fullSize=false` | primary card with chart/grid and sized parent | small KPI or summary blocks |
| `caep-section` | `fullSize=true` | already active, verify parent | compact/collapsible secondary section |
| `caep-chart` | width+height 100% | almost always for primary content | avoid excessive fixed heights |
| `caep-grid` | internal wrapper height 100% | with sized parent + grow zone | avoid in cards without minimum height |
| `caep-field` | **no default width** | always: set `width:100%` directly or place inside a sized container (R15, G15) | never leave unsized when it wraps an input |
| `caep-counter` | host `inline-block` | always in KPI rows inside `caep-column` | only avoid in compact toolbar/stats |

## Procedures

### PROC-DECIDE-FILL(containerRole, contentType) -> fillDecision

Default (R5): fill container only for primary content.

1. If `contentType` is primary `chart` or `grid`: apply R4 and ensure parent height.
2. If `contentType` is small KPI/quick actions/summary: keep compact (R6).
3. If container is secondary: prefer auto-height.
4. If whitespace remains > 30%: reduce container height or restructure area.

### PROC-HLAYOUT-WRAP(itemsCount, itemMinWidth, actionCriticality) -> wrapDecision

Default (R5): `[wrap]="false"` for stable toolbar action order.

1. If action order must stay stable: `wrap=false` and move secondary actions to overflow/menu.
2. If content is elastic (chip/tag/filter): `wrap=true`.
3. If `wrap=true`, validate resulting height and density (R6).
4. Do not use wrap to fix broken grid sizing: fix columns/sizing first.

### PROC-CARD-FULLSIZE(cardRole, parentHasHeight, containsGridOrChart) -> cardConfig

Default (R5): `caep-card` is not full-size.

1. If `containsGridOrChart=true` and `parentHasHeight=true`: use `[fullSize]="true"`.
2. If parent has no height: fix layout first (grow/height), then evaluate fullSize.
3. For KPI/summary cards: keep `fullSize=false`.

### PROC-COLUMN-ROOT-FILL(component, insideColumn, contentRole) -> widthDecision

Default (R5): inside `caep-column`, root visual block must be explicitly validated.

1. If `insideColumn=false`: no special rule.
2. If root component is `caep-counter`: always apply R11 and G9 (`width:100%`; optionally `display:block`).
3. If root component is `caep-card`: apply `width:100%`; then verify first real child in body.
4. If card body has only one `caep-v-layout` or list/table wrapper: apply G10 (`width:100%` or `flex:1 1 100%`).
5. If body has list items in `caep-v-layout`, apply G12: every row/item must have `width:100%`.
6. If content remains narrow/centered, check failed: do not compensate with padding/margin; fix root fill.

### PROC-PAGE-WRAPPER(pageType) -> layoutDecision

Default (R12): full-screen demo pages use card-wrapper pattern.

1. Create ONE `<caep-card [fullSize]="true">` as page root.
2. Put banner/header in `<ng-template #header>`.
3. Keep all page content (KPI, chart, grid, form) in card body.
4. Use `<caep-grid-layout>` with `style="padding: 20px"` inside body for grid layout.
5. NEVER create separate cards only for banner.
6. Outer host `<div>` must have `height: 100%; width: 100%;`.

### PROC-SECTION-FULLSIZE(sectionRole, collapsedUsage) -> sectionConfig

Default (R5): `caep-section` full-size already active.

1. For primary section: keep default.
2. For secondary/collapsible section: verify collapsed state and parent compactness.
3. Avoid section-in-section nesting without semantic reason (R6).

### PROC-STYLING-PASS(page) -> fixes

1. Check visual hierarchy (R7).
2. Check spacing and density (R6).
3. Check global/local actions placement (R8).
4. Apply PROC-DECIDE-FILL.
5. Apply PROC-COLUMN-ROOT-FILL to KPI/card/list inside `caep-column` (R11).
6. **Validate field widths**: for every `caep-field` in a form, verify it has explicit width or is inside a sized container. If the field has no width and no sized parent, apply `[style]="{ width: '100%' }"` (R15, G15).
7. Validate responsive behavior (R9).
8. Validate i18n (R10).

## Steps

- [ ] **Step 0 - Page wrapper**: apply PROC-PAGE-WRAPPER (R12, G13).
- [ ] **Step 0b - Inventory**: classify blocks as primary/secondary/support (R7).
- [ ] **Step 1 - Container sizing**: apply PROC-CARD-FULLSIZE and PROC-SECTION-FULLSIZE (R4, R5).
- [ ] **Step 1b - Column root sizing**: for each `caep-column`, verify first visual block is truly full-width (R11, G9, G10, G11, G12).
- [ ] **Step 2 - Horizontal actions**: apply PROC-HLAYOUT-WRAP (R3, R5, R8).
- [ ] **Step 3 - Data blocks**: place chart/grid in areas with sized parent (R4, G4, G5).
- [ ] **Step 4 - Field rhythm**: normalize fields in `caep-field` and consistent columns. For every `caep-field`, verify it has explicit width or a sized parent; collapse to `width:100%` when in doubt (R3, R15, G7, G15).
- [ ] **Step 5 - Visual cleanup**: remove whitespace, nested borders, unnecessary elevations (R6).
- [ ] **Step 6 - Responsive pass**: validate desktop/tablet/mobile (R9).
- [ ] **Step 7 - Language pass**: validate i18n (R10).

## Validation Loop

After every styling/layout change:

1. Re-check R4, R6, R8.
2. Fix only newly introduced deviations.
3. Re-run PROC-STYLING-PASS.
4. Finish only when relevant gotchas are no longer active.

## Default vs Alternatives

- Wrap on h-layout:
  Default `wrap=false` for toolbars.
  Alternative `wrap=true` only for elastic collections.
- Card fullSize:
  Default `false`.
  Alternative `true` only with defined parent height and data-heavy content.
- Section fullSize:
  Default `true`.
  Alternative compact handling via collapsed/parent in secondary blocks.
- Width/height 100%:
  Default only on primary blocks or components that require it.
  Alternative auto-size for compact/textual content.

---

## UX Design Principles

> These principles apply to all CAEP interfaces — both Angular (ng-ui-kit) and
> Form Designer. They represent the shared design contract between the two layers.

| ID | Principle |
|---|---|
| **UX1** | Organize content according to user goals, not implementation convenience. |
| **UX2** | Group related elements into the same visual section. |
| **UX3** | Choose layouts based on readability and usability, not structural convenience. |
| **UX4** | Maintain consistent spacing and alignment across similar elements. |
| **UX5** | Avoid large unused areas and excessive whitespace. |
| **UX6** | Do not spread a small amount of content across the full available width. |
| **UX7** | Field width must be proportional to the expected input length. |
| **UX8** | Similar fields should have consistent dimensions. |
| **UX9** | Actions must appear close to the data they affect. |
| **UX10** | Use only one primary action per context. |
| **UX11** | Avoid full-width buttons unless explicitly required by the scenario. |
| **UX12** | Visual hierarchy must clearly highlight primary information and actions. |
| **UX13** | If content occupies less than 40% of the available area, reduce layout width or use containers. |
| **UX14** | The final result must appear intentionally designed, not merely assembled from components. |

### Common UX Anti-Patterns

- Full-width buttons without justification
- Few controls distributed across large containers
- Two fields on the same row each forced to 50% when one is much shorter
- Large empty areas below a small chart or form
- Multiple competing primary actions on the same page
- Inconsistent spacing between cards in the same row
- Sections separated only by accidental whitespace
