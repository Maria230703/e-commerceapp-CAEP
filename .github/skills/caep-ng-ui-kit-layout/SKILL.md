---
name: caep-ng-ui-kit-layout
description: "Usage of UI Kit layout components: Shell, Horizontal Layout, Vertical Layout, Grid Layout, Row, Column and Separator. Use when structuring a page into rows, columns or grids, sizing areas, and choosing the right layout container."
---

Use Layout components to structure and align UI elements. All layouts are standalone Angular components importable from `@caep/ng-ui-kit`.

Available layout components:

- **Shell** (`caep-shell`): Main application container. Supports modes: `full`, `compact`, `split-h`, `split-v`, `single-page`. Includes responsive sidebar handling with breakpoints and integrated Toast/Messages/MessageDialog/Spinner.

Main inputs: `mode`, `loading`, `loadingStyle`, `mainSidebarStatus` (`wide`/`narrow`/`hidden`), `contextPanelStatus`, `breakpoints`, `hasSidebarToggler`, `hasMessages`, `hasToast`, `hasMessageDialog`, `messagingKey`.
Outputs: `windowChanged`, `splitChanged`, `sideChanged`, `loadingCanceled`.

Use it as the main app container. Every CAEP app should have a single root `caep-shell`.

**`mainSidebarStatus` — controlled vs uncontrolled (important, easy to get wrong):** binding `[mainSidebarStatus]` to a value that also gets *written back* from `(sideChanged)` (e.g. mirroring it into a `CaepSideMenuService.menuMode` signal you then rebind as the input) creates two owners fighting over the same state. Symptom observed: the built-in hamburger toggler disappears/stops working and the topbar's internal layout classes get miscalculated as a side effect — with no console error, so it looks like an unrelated CSS bug. Two safe patterns, don't mix them:
- **Uncontrolled (default, recommended unless you need to force the state from outside):** don't bind `[mainSidebarStatus]` at all. The shell owns open/close and the toggler works out of the box. If another part of the app needs to know/react to the current sidebar status (e.g. to also resize a logo or switch an actions row from vertical to horizontal), only *listen*: `(sideChanged)="menuService.menuMode.set($event.sideStatus.main)"` — read-only mirroring, never feed it back into `mainSidebarStatus`.
- **Fully controlled:** bind `[mainSidebarStatus]` to external state AND set `[hasSidebarToggler]="false"`, providing your own toggle button that writes to that same external state. Do not bind the input while also leaving the built-in toggler enabled — that's the broken hybrid above.

```html
<caep-shell mode="full">
  <ng-container sidebar>
    <caep-menu [items]="menuItems" />
  </ng-container>
  <ng-container main>
    <router-outlet />
  </ng-container>
</caep-shell>
```


- **Horizontal Layout** (`caep-h-layout`): Arranges elements in a horizontal row with three zones (start, center, end). Internally uses Flexbox with horizontal direction.

Inputs: `horizontalAlignment`, `verticalAlignment`, `spacing`, `grow`, `wrap`.

Default is `width: 100%` and `height: 100%`. `grow` accepts a numeric tuple (e.g. `'0,1,0'`) to control how zones expand.

```html
<caep-h-layout grow="0,1,0" [spacing]="2">
  <ng-container start>
    <caep-text>Title</caep-text>
  </ng-container>
  <ng-container end>
    <caep-button text="Action" />
  </ng-container>
</caep-h-layout>
```


- **Vertical Layout** (`caep-v-layout`): Arranges elements in a vertical column with three zones (start, center, end). Internally uses Flexbox with vertical direction.

Inputs: `horizontalAlignment`, `verticalAlignment`, `spacing`, `grow`.

Default is `width: 100%` and `height: 100%`. Use `grow` to control zone expansion.

```html
<caep-v-layout grow="0,1,0" [spacing]="2">
  <ng-container start>
    <caep-title heading="h1">Page</caep-title>
  </ng-container>
  <ng-container center>
    <!-- main content -->
  </ng-container>
  <ng-container end>
    <caep-text>Footer</caep-text>
  </ng-container>
</caep-v-layout>
```


- **Grid Layout** (`caep-grid-layout`): Responsive container based on Bootstrap grid. Organizes content into rows and columns (12-column system).

Input: `layoutMode` (`fluid`, `sm`, `md`, `lg`, `xl`, `xxl`).

Only `caep-row` goes inside it. Each `caep-row` contains only `caep-column`. Each `caep-column` should contain a single element (use nested layouts for multiple elements).

```html
<caep-grid-layout>
  <caep-row [gutter]="3">
    <caep-column [size]="6">
      <caep-text-input placeholder="First name" />
    </caep-column>
    <caep-column [size]="6">
      <caep-text-input placeholder="Last name" />
    </caep-column>
  </caep-row>
</caep-grid-layout>
```


- **Row** (`caep-row`): Row inside a Grid Layout. Contains one or more `caep-column`.

Inputs: `gutter`, `horizontalAlignment`, `verticalAlignment` (all accept responsive values).

```html
<caep-row [gutter]="3" horizontalAlignment="center">
  <caep-column [size]="4">...</caep-column>
  <caep-column [size]="4">...</caep-column>
</caep-row>
```


- **Column** (`caep-column`): Column inside a Row. Defines occupied width (1 to 12).

Inputs: `size`, `offset`, `order`, `horizontalAlignment`, `verticalAlignment` (all accept `Responsive<T>` or scalar values).

For strict mode type-checking, use numeric binding: `[size]="4"`, not `size="4"`. For responsive values: `[size]="{ sm: 12, md: 6, lg: 4, xl: 4, xxl: 4 }"` (include all required breakpoints).

```html
<caep-column [size]="{ sm: 12, md: 6, lg: 4, xl: 4, xxl: 4 }" [offset]="0">
  <caep-card title="Content">...</caep-card>
</caep-column>
```


- **Separator** (`caep-separator`): Visual divider between sections/groups.

Inputs: `orientation`, `type` (`solid`/`dashed`/`dotted`), `align`, `width`.

```html
<caep-separator type="solid" />
```


## Common combinations

**Page with sidebar and content:**
```html
<caep-shell mode="full">
  <ng-container sidebar>
    <caep-menu [items]="menuItems" />
  </ng-container>
  <ng-container main>
    <caep-v-layout grow="0,1,0" [spacing]="3">
      <ng-container start>
        <caep-h-layout grow="0,1,0">
          <ng-container start><caep-title heading="h1">Dashboard</caep-title></ng-container>
          <ng-container end><caep-button text="New" icon="plus" /></ng-container>
        </caep-h-layout>
      </ng-container>
      <ng-container center>
        <caep-grid-layout>
          <caep-row [gutter]="3">
            <caep-column [size]="4"><caep-card title="KPI 1">...</caep-card></caep-column>
            <caep-column [size]="4"><caep-card title="KPI 2">...</caep-card></caep-column>
            <caep-column [size]="4"><caep-card title="KPI 3">...</caep-card></caep-column>
          </caep-row>
        </caep-grid-layout>
      </ng-container>
    </caep-v-layout>
  </ng-container>
</caep-shell>
```

**Two-column form:**
```html
<caep-grid-layout>
  <caep-row [gutter]="3">
    <caep-column [size]="6">
      <caep-field label="First name">
        <caep-text-input [(ngModel)]="model.firstName" />
      </caep-field>
    </caep-column>
    <caep-column [size]="6">
      <caep-field label="Last name">
        <caep-text-input [(ngModel)]="model.lastName" />
      </caep-field>
    </caep-column>
  </caep-row>
  <caep-row [gutter]="3">
    <caep-column [size]="12">
      <caep-h-layout grow="0,1,0">
        <ng-container end>
          <caep-button text="Save" mode="primary" fillMode="solid" />
        </ng-container>
      </caep-h-layout>
    </caep-column>
  </caep-row>
</caep-grid-layout>
```
