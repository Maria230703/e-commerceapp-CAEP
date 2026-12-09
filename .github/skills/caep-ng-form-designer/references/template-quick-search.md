# Template: quick search

Read when building a search or browse page for an entity exposed by a datasource: full-text search over several fields, paginated results in a grid, optional KPI counters as quick filters and an optional card view. For the toolbar, pagination, KPI, card and navigation scripts and the build procedure, read `references/template-quick-search-2.md`. A plain list with no search is just a grid binding.

## Structure

```text
caep-page                      (no banner: the shell's header names the page)
  [optional] KPI bar: caep-horizontal-layout > caep-counter x N (each toggles a server filter)
  filter bar: caep-text-input (field $variables.filter) + filter selects + Clear filters
  [optional] caep-tabs (only when there are two views)
    table: caep-grid (id "grid") + paginator
    cards: caep-carousel or caep-grid-layout > card per item (image, title, subtitle, description, badge)
```

## Templates

`quick-search` (grid only) and `quick-search-kpi` (KPI + grid + card view) are instantiated by the HOST page, not by a tool: the hosting `caep-page` receives `templateId` and a new `formId` and creates the form from the template when no form has that id (templates folder: `CAEP_FORM_TEMPLATE_FOLDER`). `loadForm` only reopens an existing form; `importForm` takes form JSON, not a template id. Then adapt variables, columns and datasource.

## Variables

| Variable | Type | Initial | Purpose |
|---|---|---|---|
| `columns` | array | `[]` | `{ name, label, hidden, search, type? }` per column |
| `searchColumns` | array | `[]` | names of the columns with `search: true` |
| `searchParameters` | object | see below | last search request |
| `data` | array | `[]` | current page of results |
| `totalCount` | number | `0` | total records, for the paginator |
| `first` | number | `0` | offset of the first row |
| `filter` | string | `''` | text of the search bar |
| `ready` | boolean | `false` | true after the first load (skeleton) |
| `kpi` (KPI) | object | `{}` | KPI values loaded at init |
| `activeKpiFilter` (KPI) | object | `{}` | server filter of the active KPI |
| `activeKpiFilterName` (KPI) | string | `''` | name of the active KPI |
| `bodyItems` (cards) | array | `[]` | interpolation strings for card rows, e.g. `'Price: {{PRICE}} {{CURRENCY}}'`, each `{{…}}` holding an item property name (`price`; capitals here only) |

`searchParameters`: `{ query: '', queryFields: [], filters: {}, sortings: [{ field: '<defaultSortField>', direction: 'ASC' }], pageSize: 12, pageIndex: 0, first: 0 }`.

## Datasource mode: exactly one per grid

| Mode | Grid wiring | Search logic |
|---|---|---|
| A, function-driven (use it for toolbar + KPI filters) | `data` = property script `return $functions.search;`; NO `isDatasourceProvided` / `datasourceId` | `search(params)` calls `$datasource.search` |
| B, grid-remote | `isDatasourceProvided: true` + `datasourceId: '<id>'`; `data` not bound to a function | the grid's own pipeline; no custom `search` for this grid |

Both on one grid is the cause of text and KPI filters that seem ignored: `grid.reload()` follows the grid's remote path and bypasses `search`.

## `search(params)` (mode A, async; invariant except the sort field)

```javascript
const request = { ...(params ?? {}) };
request.filters = { ...($variables.activeKpiFilter), ...(request.filters ?? {}) };   // explicit filters win
request.query = $variables.filter ?? '';
request.queryFields = $variables.searchColumns ?? [];
request.pageSize ??= 12;
request.pageIndex ??= 0;
request.first ??= 0;
if (!request.sortings || request.sortings.length === 0) {
  request.sortings = [{ field: '<defaultSortField>', direction: 'ASC' }];
}
const selectFields = ($variables.columns ?? []).map(c => c.name);
$variables.searchParameters = request;   // always written back: pagination and reset read it
const response = await $datasource.search(request, selectFields);
$variables.data = response?.data ?? [];
$variables.first = request.first ?? 0;
$variables.totalCount = response?.totalCount ?? 0;
return response;
```

## Grid columns (property script of the grid's columns)

```javascript
return ($variables.columns ?? []).filter(c => !c.hidden)
  .map(c => ({ field: c.name, header: c.label, isFilterable: true, type: c.type ?? 'string' }));
```

## Page `init`

Before writing it: `listScriptContextSymbols` gives the exact name of the host's delegates (this file writes `$delegates`) and `getScriptContextSymbolShape` its real members, which replace `graphQL.<queryName>.<operationName>`. When no delegates symbol is listed, leave the KPI step out and tell the user which delegate the host must register. KPI and other non-search delegate calls belong here, not in property scripts.

```javascript
// 1. columns: ENTITY-SPECIFIC
$variables.columns = [
  { name: 'id',   label: 'ID',   hidden: true,  search: false },
  { name: 'code', label: 'Code', hidden: false, search: true  },
  { name: 'name', label: 'Name', hidden: false, search: true  },
];
// 2. searchable columns
$variables.searchColumns = $variables.columns.filter(c => c.search === true).map(c => c.name);
// 3. [cards] $variables.bodyItems = ['Field1: {{FIELD1}}', 'Field2: {{FIELD2}} {{FIELD3}}']; // item property names
// 4. first request
$variables.searchParameters = { query: '', queryFields: $variables.searchColumns, filters: {},
  sortings: [{ field: 'name', direction: 'ASC' }], pageSize: 12, pageIndex: 0, first: 0 };
await $functions.search($variables.searchParameters);
// 5. [KPI] const kpi = await $delegates.graphQL.<queryName>.<operationName>(...kpiTypes).toPromise();
//    $variables.kpi = { kpi1: kpi.data.kpi1, kpi2: kpi.data.kpi2 };
```

Column entries: `hidden: true` for fields fetched but not shown (`id`); `search: true` for full-text fields; `type: 'number'` (else numbers sort as strings) or `'dateTime'`.
