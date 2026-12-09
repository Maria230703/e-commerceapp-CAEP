---
name: caep-ng-ui-kit-component-guide
description: >
  Quick reference for choosing the right CAEP UI Kit component for each scenario.
  Covers all categories (layout, display, input, panel, feedback) with concise
  decision tables and the "never use X for Y" rules. Use this as a first-pass
  guide before loading the detailed skill for a specific category.
---

# CAEP UI Kit — Component Selection Guide

> **Shared reference**: this guide applies to both `@caep/ng-ui-kit` (Angular components)
> and the CAEP Form Designer (JSON-based visual designer). The components are the same;
> only the configuration API differs between the two contexts.

---

## Layout: how to structure a page

| Goal | Component |
|---|---|
| Main app container with sidebar | `caep-shell` |
| Stack elements vertically | `caep-v-layout` |
| Align elements horizontally (toolbar, header row) | `caep-h-layout` |
| Responsive multi-column grid | `caep-grid-layout` + `caep-row` + `caep-column` |
| Visually separate two sections | `caep-separator` |
| Overlay a badge or indicator on another element | Overlay Anchor *(FD only)* |

**Key rule**: use layouts for structure, spacing, and alignment. Never use panels (Card, Section) as layout wrappers.

---

## Data collection: which input to use

| Data type / scenario | Component |
|---|---|
| Short text (name, email, code) | `caep-text-input` |
| Long text (notes, description) | `caep-text-area` |
| Numeric value (quantity, price, percentage) | `caep-number-input` |
| Password / sensitive field | `caep-password-input` |
| Fixed small list selection | `caep-select` |
| Large / dynamic list with search | `caep-combo` |
| Date, time, or date range | `caep-datetime-picker` |
| Single on/off toggle | `caep-switch` |
| Single consent / flag | `caep-checkbox` |
| Multiple choices from a group | `caep-checkbox-group` |
| Exclusive choice among few options | `caep-radio-group` |
| Color selection | `caep-color-picker` |
| Hierarchical tree selection | `caep-tree-select` |
| File upload | `caep-upload` |
| Rich text / HTML editing | `caep-html-editor` |
| Code / JSON / script editing | Code Editor *(FD)* / `caep-html-editor` variant |

**Always wrap inputs in `caep-field`** to get label, validation messages, and hint text.

---

## Data display: what to use to show information

| Goal | Component |
|---|---|
| Tabular list with sorting, filters, pagination | `caep-grid` |
| KPI / single metric with progress | `caep-counter` |
| Trend, comparison, or distribution chart | `caep-chart` |
| Paginate a dataset independently | `caep-paginator` |
| Plain text content | `caep-text` |
| Page or section heading | `caep-title` |
| Vector icon | `caep-icon` |
| Status or category label (non-removable) | `caep-tag` |
| Active filter or removable label | `caep-chip` |
| Numeric notification indicator | `caep-badge` |
| Formatted HTML / CMS content | `caep-html-viewer` |
| Code or log output (preformatted) | Preformatted Text *(FD)* |
| Loading placeholder skeleton | `caep-ghost-item` |
| Linear progress bar | `caep-progressbar` |
| Circular loading indicator | `caep-spinner` |
| Breadcrumb navigation trail | `caep-breadcrumb` |

---

## Panels: how to group content

| Goal | Component |
|---|---|
| Highlight a numeric block (dashboard card) | `caep-card` |
| Group form fields semantically (full section) | `caep-section` |
| Show/hide sub-sections (FAQ, details) | `caep-accordion` |
| Alternate macro-areas of a page | `caep-tabs` |
| Sequential guided flow (wizard) | `caep-stepper` |
| Page header with high visual impact | `caep-banner` |
| Short contextual overlay near a trigger | `caep-popover` |
| Scrolling gallery of items | `caep-carousel` |
| Embed a reusable form/page module | Widget *(FD only)* |

---

## Feedback and actions

| Goal | Component |
|---|---|
| Primary or secondary action button | `caep-button` |
| Temporary notification (top-right corner) | `caep-toast` |
| Persistent inline messages on page | `caep-messages` |
| Single inline message | `caep-message` |
| Confirmation or alert modal | `caep-message-dialog` |
| Complex content modal | `caep-dialog` |
| Dynamically loaded component modal | Dynamic Dialog |

---

## Component disambiguation rules

These pairs are frequently confused:

| Instead of... | Use... | When |
|---|---|---|
| `caep-text` | `caep-title` | heading for a section or page |
| `caep-tag` | `caep-chip` | the label must be removable by the user |
| `caep-select` | `caep-combo` | list is large, dynamic, or needs remote search |
| `caep-checkbox` | `caep-switch` | the state is a setting toggle (immediate effect) |
| `caep-checkbox` | `caep-radio-group` | options are mutually exclusive |
| `caep-accordion` | `caep-tabs` | sections are alternative macro-areas, not collapsible details |
| `caep-stepper` | `caep-tabs` | steps are sequential and depend on each other |
| `caep-card` | `caep-section` | content must be a full-width expandable block (not a card widget) |
| `caep-counter` | `caep-progressbar` | showing a percentage completion bar (not a KPI number) |
| `caep-html-viewer` | `caep-text` | content is plain text without HTML markup |
| `caep-dialog` | `caep-popover` | content is large, complex, or requires user confirmation |

---

## Dashboard composition pattern

Standard structure for dashboards and data pages:

```
Page root
├── Banner (page header with title + primary action)
└── Grid Layout (content area)
    ├── Row — KPI strip
    │   ├── Column (3) → Counter
    │   ├── Column (3) → Counter
    │   ├── Column (3) → Counter
    │   └── Column (3) → Counter
    ├── Row — main analysis
    │   ├── Column (8) → Card → Chart (main)
    │   └── Column (4) → Card → Chart (secondary)
    └── Row — detail list
        └── Column (12) → Card → Grid
```

## Form composition pattern

Standard structure for data collection forms:

```
Page root
├── Section (or Card) — header with title + save action
└── Content area
    └── Grid Layout
        ├── Row → Column (6) → Field → Input
        │         Column (6) → Field → Input
        ├── Row → Column (12) → Field → TextArea
        └── Row → Column (12) → Horizontal Layout
                                 ├── start: Button (Cancel)
                                 └── end: Button (Save)  ← primary
```
