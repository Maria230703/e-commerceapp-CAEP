---
name: caep-ng-ui-kit-form-inputs
description: Usage of UI Kit Form Input components. Text Input, Text Area, Number Input, Password Input, Select, Combo, Datetime Picker, Checkbox, Radio Group, Switch, Color Picker, Tree Select, Upload, HTML Editor, Field.
---

Use Form Input components to collect user data. All components support `ngModel`, `formControl`, and `formControlName` through `CaepControlValueAccessorDirective`.

## Field wrapper

- **Field** (`caep-field`): Wrapper for any input field. Adds label, validation, and hint.

Inputs: `label`, `floatLabel`, `hideRequiredMarker`, `hintText`, `hintIcon`, `errorMessages`, `direction`.

Auto-detects `Validators.required`, resolves FormControl error messages, supports custom mapping, i18n, and generic fallback.

> **Width rule (R15):** `caep-field` has **no default width**. The input inside will collapse to minimum content width if the field has no explicit size. Always either set `[style]="{ width: '100%' }"` on the field, or place it inside a `caep-column` / sized layout zone that provides width.

```html
<!-- Field inside a column — column provides the width -->
<caep-column [size]="6">
  <caep-field label="Email">
    <caep-text-input [(ngModel)]="user.email" />
  </caep-field>
</caep-column>

<!-- Field with explicit width — standalone use -->
<caep-field label="Email" [style]="{ width: '100%' }">
  <caep-text-input [(ngModel)]="user.email" />
</caep-field>

<!-- Unsized field — input collapses to minimum width -->
<caep-field label="Email">
  <caep-text-input [(ngModel)]="user.email" />
</caep-field>
```


## Input components

- **Text Input** (`caep-text-input`): Single-line text input.

Inputs: `type` (`text`/`email`/`password`/`tel`/`url`), `mode` (`outlined`/`text`), `mask`, `slotChar`, `prefixIcon`, `tailIcon`, `placeholder`, `readonly`, `maxLength`, `size`.
Outputs: `changed`, `inputReceived`, `keyPressed`, `keyReleased`, `valueChange`.

```html
<caep-field label="Name">
  <caep-text-input [(ngModel)]="user.name" placeholder="Enter name" />
</caep-field>
```


- **Text Area** (`caep-text-area`): Multi-line text input.

Inputs: `autoResize`, `placeholder`, `readonly`, `maxLength`.
Outputs: `resized`, `changed`, `inputReceived`.

```html
<caep-field label="Description">
  <caep-text-area [(ngModel)]="item.description" [autoResize]="true" />
</caep-field>
```


- **Number Input** (`caep-number-input`): Numeric input with formatting.

Inputs: `format`, `min`, `max`, `step`, `mode` (`decimal`/`currency`), `showButtons`, `buttonLayout`, `prefix`, `suffix`, `locale`, `useGrouping`, `maxFractionDigits`, `minFractionDigits`, `showClear`.
Outputs: `inputReceived`, `changed`.

```html
<caep-field label="Price">
  <caep-number-input [(ngModel)]="product.price" mode="currency" prefix="$" [minFractionDigits]="2" />
</caep-field>
```


- **Password Input** (`caep-password-input`): Password input with visibility toggle and strength feedback.

Inputs: `mode`, `showToggler`, `showFeedback`, `showClear`, `mediumRule`, `strongRule`, `mediumLabel`, `strongLabel`, `weakLabel`, `promptLabel`.
Outputs: `cleared`, `changed`.

```html
<caep-field label="Password">
  <caep-password-input [(ngModel)]="user.password" [showToggler]="true" [showFeedback]="true" />
</caep-field>
```


- **Select** (`caep-select`): Single-select dropdown.

Inputs: `options`, `labelField`, `valueField`, `childrenField`, `group`, `filter`, `filterBy`, `filterDelay`, `showClear`, `size`.
Outputs: `filtered`, `opened`, `closed`, `changed`.

```html
<caep-field label="Country">
  <caep-select [(ngModel)]="user.country" [options]="countries" labelField="name" valueField="code" [filter]="true" />
</caep-field>
```


- **Combo** (`caep-combo`): Autocomplete/combo-box with server-side support, pagination, and multi-selection.

Inputs: `items` (array / async callback / datasource ID), `labelField`, `valueField`, `disabledField`, `trackBy`, `multiple`, `group`, `childrenField`, `minLength`, `debounceTime`, `focusQuery`, `pageSize`, `sortings`, `filterFields`, `searchMode`, `getItemByValue`, `showClear`, `emptyMessage`.
Outputs: `itemSelected`, `itemUnselected`, `opened`, `closed`.

```html
<caep-field label="Customer">
  <caep-combo [(ngModel)]="order.customerId" items="customers-datasource" labelField="name" valueField="id" [pageSize]="20" />
</caep-field>
```


- **Datetime Picker** (`caep-datetime-picker`): Date/time picker.

Inputs: `dateOnly`, `dateFormat`, `hourFormat`, `selectionMode`, `firstDayOfWeek`, `numberOfMonths`, `showTime`, `showIcon`, `showClear`, `showWeek`, `timeOnly`, `inline`, `minDate`, `maxDate`, `disabledDates`, `disabledDays`, `locale`.
Outputs: `pickerOpened`, `pickerClosed`, `changed`.

```html
<caep-field label="Birth date">
  <caep-datetime-picker [(ngModel)]="user.birthDate" [dateOnly]="true" dateFormat="dd/mm/yy" [showIcon]="true" />
</caep-field>
```


- **Checkbox** (`caep-checkbox`): Single checkbox.

Inputs: `binary`, `label`, `groupName`, `trueValue`, `falseValue`, `value`, `checkboxIcon`.
Outputs: `changed`.

```html
<caep-checkbox [(ngModel)]="user.acceptTerms" [binary]="true" label="I accept terms" />
```


- **Checkbox Group** (`caep-checkbox-group`): Checkbox group.

Inputs: `options`, `labelField`, `valueField`, `descriptionField`, `disabledField`, `direction`, `spacing`, `size`, `hintMode`.
Outputs: `changed`.

```html
<caep-field label="Interests">
  <caep-checkbox-group [(ngModel)]="user.interests" [options]="interestOptions" labelField="label" valueField="value" direction="vertical" />
</caep-field>
```


- **Radio Group** (`caep-radio-group`): Radio button group.

Inputs: `options`, `labelField`, `valueField`, `descriptionField`, `disabledField`, `direction`, `spacing`, `size`, `hintMode`.
Outputs: `changed`.

```html
<caep-field label="Gender">
  <caep-radio-group [(ngModel)]="user.gender" [options]="genderOptions" labelField="label" valueField="value" />
</caep-field>
```


- **Switch** (`caep-switch`): On/off toggle.

Inputs: `label`, `trueValue`, `falseValue`.
Outputs: `changed`.

```html
<caep-switch [(ngModel)]="settings.notifications" label="Enable notifications" />
```


- **Color Picker** (`caep-color-picker`): Color picker.

Inputs: `format` (`hex`/`rgb`/`hsb`), `inline`, `useInput`, `size`.
Outputs: `opened`, `closed`, `changed`.

```html
<caep-field label="Theme color">
  <caep-color-picker [(ngModel)]="settings.themeColor" format="hex" [useInput]="true" />
</caep-field>
```


- **Tree Select** (`caep-tree-select`): Hierarchical tree selector.

Inputs: `values` (required, `CaepTreeSelectNodeCollection`), `placeholder`, `containerStyleClass`.

```html
<caep-field label="Category">
  <caep-tree-select [(ngModel)]="item.category" [values]="categoryTree" placeholder="Select..." />
</caep-field>
```


- **Upload** (`caep-upload`): File upload component.

Inputs: `name`, `url`, `method`, `multiple`, `accept`, `mode` (`advanced`/`basic`), `auto`, `maxFileSize`, `fileLimit`, `showUploadButton`, `showCancelButton`, `headers`, `size`.
Outputs: `beforeUpload`, `sent`, `uploaded`, `uploadError`, `cleared`, `removed`, `selected`, `uploadProgress`.

```html
<caep-field label="Attachments">
  <caep-upload name="files" url="/api/upload" [multiple]="true" accept="image/*,.pdf" [maxFileSize]="5000000" />
</caep-field>
```


- **HTML Editor** (`caep-html-editor`): Rich text editor (Quill-based).

Inputs: `toolbarConfig` (`basic`/`standard`/`full` or custom), `counterVisible`, `sanitizePolicy`.
Outputs: `initialized`, `selectionChanged`, `changed`.

```html
<caep-field label="Content">
  <caep-html-editor [(ngModel)]="article.content" toolbarConfig="standard" [counterVisible]="true" />
</caep-field>
```



## Enum-backed selects

`caep-select` and `caep-combo` accept an `enum` input: the `EnumDescriptor` of the enum (see
`@caep/common`). The options become the translated members in declaration order, and
the value bound to the control is the value the member carries.

```html
<caep-select [enum]="TicketStatusEnum" [(ngModel)]="form.status" />
<caep-combo  [enum]="TicketStatusEnum" [(ngModel)]="filter.status" />
```

This replaces a hand written option array kept aligned with the enum plus a translation pipe
written case by case. It also does something an option array cannot: the incoming value is read
through the descriptor, so an integer from REST, an UPPER_SNAKE name from GraphQL and a value
taken from a route parameter all select the same member. A value the descriptor does not know is
left untouched.

`enum` is mutually exclusive with `options` / `items`: when both are given, the explicit one
wins. Labels follow the active locale; a member with no translation falls back to its own name.

## caep-form-control vs manual inputs

When the model uses **`@Aspect()` and `@Validation()` decorators** (from `@caep/ng-forms`), always prefer `<caep-form-control>`:

```html
<caep-form-group [model]="customer">
  <caep-form-control [model]="customer" field="firstName" />
  <caep-form-control [model]="customer" field="email" />
</caep-form-group>
```

When the model **does not use decorators**, use manual input components with `caep-field`:

```html
<caep-field label="Name">
  <caep-text-input [(ngModel)]="customer.firstName" />
</caep-field>
```
