---
name: caep-ng-ui-kit-data-display
description: Usage of UI Kit Data Display components. Grid (data table), Chart, Counter, Text, Title, Icon, Tag, Chip, Badge, Banner, Progress Bar, Spinner, Ghost Item, HTML Viewer, Paginator, Breadcrumb, Side Menu.
---

Use Data Display components to present data, content, indicators, and navigation.

## Data display components

- **Grid** (`caep-grid`): Full data table with pagination, sorting, filters, inline editing, row expansion, column reordering, resize, virtual scroll, and state persistence.

Required: `datasource` (array, async callback, or DI datasource ID), `columns` (`CaepGridColumn<T>[]`).

Always prefer a DI datasource (a class extending `CaepBaseDatasource<T>`) for cleaner, reusable code.

```typescript
// customers.datasource.ts
@Injectable()
export class CustomersDatasource extends CaepBaseDatasource<Customer> {
  readonly id = 'customers-datasource';
  async load(params: CaepDatasourceLoadParams<Customer>) {
    // fetch data from API
    return { data: [...], totalCount: 100 };
  }
}
```

```html
<caep-grid datasource="customers-datasource" [columns]="columns" [paginator]="true" [pageSize]="10">
</caep-grid>
```

Per-column templates are `ng-template`s that match a column by name: the cell (`caepGridColumn`), the header (`caepGridColumnHeader`), the filter (`caepGridColumnFilter`) and the **footer** (`caepGridColumnFooter`). The footer is ONE row at the bottom of the table with one cell per column, aligned with the body cells (the cells for the selection, details, reorder and commands columns are empty): set `footerTemplateName` on the column and give the template the same name. The row is rendered only when at least one column has a footer template. Typical use: totals.

```typescript
columns: CaepGridColumn<Line>[] = [
  { field: 'description', header: 'Description' },
  { field: 'net', header: 'Net', type: 'number', align: 'end', footerTemplateName: 'net-total' }
];
```

```html
<caep-grid [datasource]="lines" [columns]="columns">
  <ng-template caepGridColumnFooter="net-total" let-column="column">{{ subtotal() | number: '1.2-2' }}</ng-template>
</caep-grid>
```


- **Chart** (`caep-chart`): Chart component (Chart.js via Optimus UI Chart). Supports automatic dark mode.

Required: `type` (`CaepChartType`: bar, line, pie, doughnut, radar, polarArea, bubble, scatter).
Inputs: `data`, `options`, `plugins`, `responsive`.
Output: `dataSelect`.

```html
<caep-chart type="bar" [data]="chartData" [options]="chartOptions" />
```


- **Counter** (`caep-counter`): KPI counter with integrated progress bar.

Inputs: `value`, `percentage`, `text`, `icon`, `layout`, `fillMode`, `progressColor`, `accentColor`, `abbreviated`, `showProgress`, `showPercentage`, `percentageDecimalPlaces`.

```html
<caep-counter [value]="128" text="Orders" icon="shopping-cart" [showProgress]="true" [percentage]="75" />
```


- **Paginator** (`caep-paginator`): Standalone paginator.

Inputs: `totalRecords`, `rowsPerPage`, `first`, `page`, `pageLinkSize`, `rowsPerPageOptions`, `size`, `showCurrentPageReport`.
Output: `stepChanged`.

```html
<caep-paginator [totalRecords]="totalItems" [rowsPerPage]="10" (stepChanged)="onPageChange($event)" />
```



### Enum columns

A column whose value is an enum takes `type: 'enum'` and the enum's descriptor:

```typescript
// before
{ field: 'statusId', header: 'Status', type: 'number', isFilterable: true,
  transform: (_, __, value) => value !== undefined
    ? this.i18n.translate(`enums.TicketStatusDto.${value}`)
    : String(value ?? '') }

// after
{ field: 'status', header: 'Status', type: 'enum', enum: TicketStatusEnum, isFilterable: true }
```

The cell renders the translated member, the filter offers the members in a combo and matches on
the value they carry, and the cell editor offers the same list. Filterable enum columns default
to `equals` / `notEquals` match modes, as select columns do; pass `operations` to narrow that.

The filter value is the value the enum carries. Over a GraphQL datasource (`BaseDatasourceDelegates`)
the `search` delegate has to return its builder with `.ofType(Dto)`, so the filter reaches the server
as the enum literal the schema declares.

## Text and content components

- **Text** (`caep-text`): Plain text with typography styles.

Input: `display`. Styled via `CaepTextStyleDirective` (`mode`, `size`, `weight`).

```html
<caep-text size="large" weight="bold">Total: $120.00</caep-text>
```


- **Title** (`caep-title`): Semantic heading (h1-h6).

Inputs: `heading`, `icon`.

```html
<caep-title heading="h2" icon="users">Active users</caep-title>
```


- **Icon** (`caep-icon`): Icon from an icon set or URL.

Inputs: `iconName` (alias `icon`), `iconSet`, `spin`, `url`, `iconClasses`, `iconStyles`. Styled via `CaepIconStyleDirective`.

```html
<caep-icon icon="check" mode="success" size="large" />
```


- **HTML Viewer** (`caep-html-viewer`): Sanitized HTML rendering.

Inputs: `value`, `placeholder`, `sanitizePolicy` (`strict`/`minimal`/`balanced`/`none`), `ariaLabel`.

```html
<caep-html-viewer [value]="article.htmlContent" sanitizePolicy="balanced" />
```


## Indicators and status components

- **Tag** (`caep-tag`): Label for states and categories.

Inputs: `text`, `icon`, `mode`, `rounded`.

```html
<caep-tag text="Active" mode="success" [rounded]="true" />
```


- **Chip** (`caep-chip`): Chip with optional remove action.

Inputs: `text`, `icon`, `image`, `removable`.
Output: `removed`.

```html
<caep-chip text="Angular" [removable]="true" (removed)="removeFilter('Angular')" />
```


- **Badge**: Exposed through `CaepButtonComponent` (`badge` input) or as an overlay badge.

```html
<caep-button icon="bell" [badge]="notificationCount" />
```


- **Banner** (`caep-banner`): Hero/information banner.

Inputs: `title`, `subtitle`, `background`, `graphics`, `graphicsOpacity`, `overlay`.

```html
<caep-banner title="Dashboard" subtitle="General overview" background="linear-gradient(135deg, #667eea 0%, #764ba2 100%)" />
```


- **Progress Bar** (`caep-progressbar`): Progress bar.

Inputs: `value` (0-100), `color` (string or threshold map), `indeterminate`, `showValue`.

```html
<caep-progressbar [value]="uploadProgress" [showValue]="true" />
```


- **Spinner** (`caep-spinner`): Circular loading indicator.

Inputs: `animationDuration`, `color`, `fill`, `size`, `strokeWidth`.

```html
<caep-spinner size="large" />
```


- **Ghost Item** (`caep-ghost-item`): Skeleton placeholder for loading states.

Inputs: `shape`, `borderRadius`.

```html
<caep-ghost-item shape="rectangle" />
```


## Navigation components

- **Breadcrumb** (`caep-breadcrumb`): Breadcrumb navigation.

Inputs: `items` (`CaepNavigationItem[]`), `separator`, `itemTemplate`.
Output: `itemSelected`.

```html
<caep-breadcrumb [items]="breadcrumbItems" (itemSelected)="navigateTo($event)" />
```


- **Side Menu** (`caep-menu`): Side navigation menu.

Inputs: `items` (`CaepMenuItem[]`), `mode` (`normal`/`narrow`), `size`, `multiple`, `transparent`, `showPanels`.
Output: `itemSelected`.

```html
<caep-menu [items]="menuItems" mode="normal" [multiple]="false" (itemSelected)="onMenuSelect($event)" />
```
