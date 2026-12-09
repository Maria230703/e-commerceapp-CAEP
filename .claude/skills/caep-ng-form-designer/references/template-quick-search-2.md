# Template: quick search, scripts and build

Read after `references/template-quick-search.md` (structure, variables, datasource modes, `search`, `init`): the toolbar, pagination, KPI, card view and navigation scripts, and the build procedure.

## Paginator `pageChange`

```javascript
$variables.searchParameters.first = $event.first;
$variables.searchParameters.pageIndex = $event.page;
await $functions.search($variables.searchParameters);
```

## Filter bar

Filters apply as the user changes them, with no Search button. The search input calls `$functions.applyFilters()` from its change event (`readElementEvents`), each filter select likewise.

```javascript
// applyFilters()
$variables.searchParameters.first = 0;
$variables.searchParameters.pageIndex = 0;
const grid = $getComponent('grid');
if (grid) { grid.reload(); } else { await $functions.search($variables.searchParameters); }
```

## Clear filters button

Flat, shown only while a filter is active: `hidden` script `return !$variables.filter && !$variables.activeKpiFilterName;`. Click:

```javascript
$variables.filter = '';
$variables.activeKpiFilter = {};
$variables.activeKpiFilterName = '';
$variables.searchParameters.filters = {};
await $functions.applyFilters();
```

Both try `$getComponent('grid').reload()` first (it reloads through the grid's `data` function) and call `search` only as a fallback.

## Grid columns and states

- First column: the record's name, selectable, opening the details page (below); numbers and dates right-aligned (`align: 'end'`); status as a `caep-tag` in a column template, severity from the application's one status vocabulary.
- Row actions: at most two icon-only `caep-button` with a tooltip; delete never among them.
- Empty grid: "no data yet" while no filter is active (with the create action), "no results" with Clear filters while one is: two texts chosen by the same condition as the button.

## KPI counters

Click, one per KPI (replace `<kpiName>` and the filter object):

```javascript
if ($variables.activeKpiFilterName === '<kpiName>') {
  $variables.activeKpiFilterName = '';
  $variables.activeKpiFilter = {};
} else {
  $variables.activeKpiFilterName = '<kpiName>';
  $variables.activeKpiFilter = { stockQuantity: { operation: 'lt', value: 10, operators: 'and' } };
  // other shapes: { imageUrl: { operation: 'eq', value: '', operators: 'and' } }
  //               { isFeatured: { operation: 'eq', value: true, operators: 'and' } }
}
const grid = $getComponent('grid');
if (grid) { grid.reload(); } else { await $functions.search(undefined); }
```

- `variant` script: `return $variables.activeKpiFilterName === '<kpiName>' ? 'solid' : 'outlined';`
- `value` script: `return $variables.kpi.<field>;`
- KPI values are loaded once in `init` and not re-queried on filter changes.
- `$datasource.search` serves the list; `$delegates` calls serve only KPI aggregates and other non-search operations.

## Card view: per-item property scripts

Inside the repeating item, `$item.value` is the current row.

| Property | Script |
|---|---|
| image | `const i=$item.value??{}; if(i.imageUrl) return i.imageUrl; if(i.image) return i.image; return $utils.getNameAvatar(i.name??'Item');` |
| title | `const i=$item.value??{}; return i.name??i.title??'Item';` |
| subtitle | ``const i=$item.value??{}; return `${i.brand??'—'} • ${i.category??'—'}`;`` |
| description | `const i=$item.value??{}; return i.shortDescription??i.description??'';` |
| price | ``const i=$item.value??{}; const v=Number(i.price); return Number.isNaN(v)?'—':`${v.toFixed(2)} ${i.currency??'EUR'}`;`` |
| stock badge text | ``const i=$item.parent?.value??$item.value??{}; const q=Number(i.stockQuantity??0); if(q<=0) return 'Out of stock'; if(q<10) return `Low stock (${q})`; return `Available (${q})`;`` |
| stock badge severity | `const i=$item.parent?.value??$item.value??{}; const q=Number(i.stockQuantity??0); if(q<=0) return 'danger'; if(q<10) return 'warn'; return 'success';` |
| body row text | `return $utils.interpolate($item.value, $item.parent.value);` |

## Opening the details page

From the grid row click, the card click or a "Details" button, navigate with `$navigation` (never a manual router call):

```javascript
const id = $event?.id ?? $event?.value?.id ?? $item?.value?.id;
if (!id) return;
$navigation.navigate({ state: 'product-details', routeParams: [id] });
```

`state` is the project's real details state; `routeParams` follow the order of that state's route.

## Build procedure

1. Have the host instantiate `quick-search` or `quick-search-kpi` with a new `formId`.
2. Ask the user which datasource the form uses, then pick ONE datasource mode for the grid.
3. Write the entity's `columns` in `init`; set the default sort field in `search` and `init`; page size defaults to `12`.
4. Replace the template's Search / Reset buttons with the filter bar and Clear filters above; delete any banner and title: the shell's header names the page.
5. KPI (optional): ask which metrics to show; one `caep-counter` per metric in the KPI bar, with `value`, `variant` and click scripts above; the KPI query in `init`. Only metrics that are real server filters.
6. Card view (optional): `caep-tabs` with the grid + paginator in tab 1 and a `caep-carousel` or `caep-grid-layout` bound to `$variables.data` in tab 2, items built with the per-item scripts, click navigating to the details page.
7. Name the form for the entity (e.g. `customers-search`) with `setFormMetadata`, then `saveForm`.

## Fixed and configurable

| Part | Fixed | Configurable |
|---|---|---|
| `search`, grid columns script, filters, pagination | body | `search`: the default sort field |
| KPI toggle | structure | KPI name, filter object |
| `columns`, `bodyItems`, KPI query in `init` | | entirely entity-specific |
| page size, datasource | | default `12`; the entity's datasource |
