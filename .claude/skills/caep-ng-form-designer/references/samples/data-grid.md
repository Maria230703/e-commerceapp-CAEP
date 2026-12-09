# Sample: data grid with a function data source

Read when a grid must page, sort and filter a large in-memory list, use cell templates, or edit
a row in a popover.

## What it shows

- `data` returns the **function itself** (`return $functions.getPeople;`): the grid calls it with
  `{ pageIndex, pageSize, sortings, filters }` and expects `{ data, totalCount }`.
- Columns declare `isFilterable`, `type` (`text`, `date`), `operations` and `dateFormat`; cells
  with `hasTemplate` are filled by elements placed under the grid, reading
  `$template.value.rowData`.
- Grid methods through `$getComponent('<grid id>')`: `refresh()`, `reload()`,
  `updateRow({ type: 'key', key }, row)`.
- A row edit in a `caep-popover` inside a cell template: copy the row into a variable, bind a
  `caep-form-group` to it, write it back with `updateRow`.

## Variables

| Name | Type | Initial value |
|---|---|---|
| `people` | array | `[]` |
| `current` | object | `{}` |
| `count` | number | `100` |

## Functions

**`generateData()`** async void: fetches `https://randomuser.me/api/?seed=caep&results=${$variables.count}`,
assigns `$variables.people`, then
`$services.messageService.showToast({ title: 'Success', message: ..., mode: 'success' })`.

**`getPeople(params)`** any

```ts
let data = [...$variables.people];
if (params?.filters) {
  data = $functions.applyFilters(data, params?.filters);
}
if (params.sortings?.length) {
  data.sort((a, b) => {
    for (const sort of params.sortings) {
      const dir = sort.direction?.toUpperCase() === 'DESC' ? -1 : 1;
      const aVal = $functions.getNestedValue(a, sort.field);
      const bVal = $functions.getNestedValue(b, sort.field);
      if (aVal < bVal) return -1 * dir;
      if (aVal > bVal) return 1 * dir;
    }
    return 0;
  });
}
const start = params.pageIndex * params.pageSize;
return { data: data.slice(start, start + params.pageSize), totalCount: data.length };
```

**`getNestedValue(obj, path)`**: `return path.split('.').reduce((acc, key) => acc?.[key], obj);`

**`applyFilters(data, filters)`** array: `filters` is keyed by field (dot paths allowed); each
entry has `value`, `operation` and `operator`. It implements the string operations `contains`,
`equals`, `startsWith`, `endsWith` and the date operations `dateIs`, `dateIsNot`,
`dateBefore`, `dateAfter`, and combines the results with `or` when any entry's `operator` is
`or`, else with `and`.

## Column definition (one of 12)

```json
{ "id": "1", "name": "name", "field": "name.first", "header": "Name", "hasTemplate": true,
  "isFilterable": true, "type": "text", "operations": ["contains"] }
```

A date column: `"field": "dob.date", "type": "date", "dateFormat": "short", "operations":
["dateIs","dateIsNot","dateBefore","dateAfter"]`. Fixed widths: `"width": "60px"`.

## Tree

- `caep-page` (init: `$functions.generateData();`)
  - `caep-card`
    - `caep-grid` (data: `return $functions.getPeople;`;
      hidden: `return $variables.people.length === 0`)
      - `caep-image` (avatar cell; url: `return $template.value.rowData?.picture?.thumbnail;`)
      - `caep-text` (name cell; text from `$template.value.rowData?.name`)
      - `caep-popover` (edit cell)
        - `caep-icon` (zone `trigger`; selectable; clicked: `$variables.current = { ...$template.value.rowData };`)
        - `caep-vertical-layout` (zone `content`)
          - `caep-text` (text: `Edit Contact Details`)
          - `caep-form-group` (field: `$variables.current`)
            - `caep-horizontal-layout`
              - `caep-field` (label: `Email`) > `caep-text-input` (type: `email`, field: `email`)
              - `caep-field` (label: `Phone`) > `caep-text-input` (field: `phone`)
          - `caep-button` (text: `Save`; clicked:
            `$getComponent('data-grid').updateRow({ type: 'key', key: $template.value.rowData.cell }, $variables.current);`)
    - `caep-banner`
      - `caep-horizontal-layout`
        - `caep-text` (text: `Users count`)
        - `caep-number-input` (field: `$variables.count`, step: `10`, min: `10`)
        - `caep-button` (text: `Generate`; clicked: `$functions.generateData();`)
        - `caep-button` (text: `Refresh Page`; clicked: `$getComponent('data-grid').refresh()`)
        - `caep-button` (text: `Reload Grid`; clicked: `$getComponent('data-grid').reload();`)
