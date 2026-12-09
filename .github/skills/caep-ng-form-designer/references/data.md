# Data components

Read when showing tabular data, charts, KPI counters or paging with Grid, Chart, Counter or
Paginator. For editing rows in a grid, read `references/grid-editable.md`.

## Grid

- Column templates, commands and row details exist only when their dedicated property is
  enabled: enable it before adding child elements to the zone.
- Configure columns with `setGridColumns`.
- **Column totals** go in the column footer: enable `hasFooterTemplate` on the column with
  `setGridColumns`, then read the new zone id with `readFormStructure`. A "<column> Footer" zone
  appears, aligned with the column and rendered as one row at the bottom of the table.
- Bind a footer input through a `caep-form-group` on the variable (`field = $variables.<name>`)
  with the input's relative `field = <property>`. A nested global path bound directly on the
  input starts empty. The complete case (computed rows and totals) is in
  `references/rule-engine.md` and the rule-engine invoice sample in `references/samples.md`.
- For large or dynamic data use an external datasource, not static inline data.
- The client builds the whole query, default order included; the server only applies it.
  `$datasource.search(request, fields)` reads only `query`, `queryFields`, `filters`,
  `sortings`, `pageIndex` and `pageSize`, and ignores any other key silently (`sort`
  included, the name the datasource config uses): a renamed key drops the sorting or the filter.
- Do not enable filters, details, commands, selection and virtual scroll all at once.

```
Section (Search results)
  Grid
    Column Template (status)
    Column Footer (amount) -> Form Group (field = $variables.order)
                               -> Number Input (field = total, readonly)
    Commands Template
    Details Template
```

## Chart

- No child elements.
- Keep `data` and `chartType` consistent; `chartType` takes Chart.js types (bar, line, pie,
  doughnut, ...).
- When it is the main content of a Card, give it `width: 100%`.
- `data` is `{ labels, datasets }`, static JSON or returned by a property script:
  `{ "labels": ["Jan","Feb"], "datasets": [{ "label": "Sales 2026", "data": [5100,6200] }] }`.
  A pie or doughnut takes one dataset. Leave series colors to the theme: no `borderColor` or
  `backgroundColor` values in the data.

## Counter

- A KPI value with optional text, percentage, status or progress.
- An inner template exists only when `hasTemplate` is enabled.
- Counter is selectable (see `references/components.md`).
- KPI row: Grid Layout, one Row, one Column per Counter sized 12 on phone, 6 on tablet, 3 on
  desktop (per-breakpoint sizes, `references/layouts.md`).

## Paginator

- No child elements.
- Keep `totalRecords`, `rowsPerPage`, `first` and `page` in sync with the data source; update
  `totalRecords` when the data is filtered.
- Not for small static lists.
