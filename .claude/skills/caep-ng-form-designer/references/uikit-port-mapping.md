# UI-Kit to Form Designer mapping

Read while writing the conversion map of a UI-Kit page (`references/uikit-port.md`): which
element each selector or tag becomes, its zones, the defaults to set by hand, validators.

## Element names

Never use a UI-Kit selector as an `elementType` without checking it here. Renamed:

| UI-Kit selector | Form Designer element |
|---|---|
| `caep-h-layout` | `caep-horizontal-layout` |
| `caep-v-layout` | `caep-vertical-layout` |
| `caep-radio-button` | `caep-radiobutton` |
| `caep-progressbar` | `progressbar` (no prefix) |
| `caep-messages` | `caep-message` |
| `caep-monaco-editor` | `code-editor` (no prefix) |

Every other UI-Kit selector keeps its name (`caep-form-group` included); `readElementNameList`
is the authority. Same name never means same properties: discover them (core rules).

- **No equivalent** (open point): `caep-shell` (port only its content; shell, sidebar, toggler
  and routing stay in the host; never imitate the shell with layouts), `caep-menu`,
  `caep-tree-select`, `caep-zoom-pan`, `caep-dynamic-dialog`. `caep-virtual-scroller` is the
  `virtualScroll` property of a repeater container.
- **Rebuilt from other elements**: `caep-form-control` and `caep-form-array` (below).
- **Form Designer only**: `caep-page` (the existing root), `caep-widget`, `caep-pre`,
  `caep-image`, `code-editor`, `progressbar`, `caep-ghost-item` (a loading state written with
  `@if` in the page).

## Plain HTML

| Source | Element |
|---|---|
| layout `<div>` | `caep-vertical-layout` / `caep-horizontal-layout` / `caep-grid-layout` |
| boxed `<div>` (border, background) | `caep-card` or `caep-section` when it has a heading, else a layout with style properties |
| `<h1>`..`<h6>` | `caep-title` |
| `<p>`, `<span>`, `{{ }}` | `caep-text` |
| `<img>` / `<pre>`, `<code>` | `caep-image` / `caep-pre` |
| `<button>`, `<a routerLink>` | `caep-button` (navigation: `references/uikit-port-logic.md`) |
| `<ul>`/`<ol>` + `@for` | a layout with `repeater: true` |
| `<table>` | `caep-grid` + `setGridColumns`, never a hand-built row tree |
| `<ng-container>`, `<ng-template>` | no node: collapse into the wrapped child or a script |

## Zones

A projection attribute (`<caep-button start>`) becomes the zone of `createElement`; no attribute
means the default zone (`center` for layouts).

| Element | Zones |
|---|---|
| horizontal/vertical layout, `caep-banner` | `start`, `center`, `end` (drawn only with `showStart`/`showCenter`/`showEnd` on) |
| `caep-card` | `header`, `title`, `subtitle`, `content`, `footer` |
| `caep-section` | `header`, `icon`, `content`, `footer` |
| `caep-carousel` | `header`, `content`, `footer` |
| `caep-dialog` | `content`, `footer` |
| `caep-grid` | `commands`, `details`, `rowEditActions` |
| `caep-popover` / `caep-overlay-anchor` | `trigger`, `content` / `content`, `overlay` |
| `caep-select` / `caep-upload` | `item`, `group` / `header`, `empty` |
| `caep-password-input` | `header`, `footer` |
| `caep-toast`, `caep-message-dialog` | `message`, `headless` |
| `caep-image` | `absolute` |
| page, row, column, grid-layout, field, form-group, counter, `progressbar`, grid-stack(-item) | `content` |
| `caep-tabs`, `caep-accordion`, `caep-stepper` | one zone per tab/panel/step id: configure them, then read the ids from `zones` in `readFormStructure` |

`caep-banner` ships all three flags off, `showCenter` included.

## Defaults differ: set them explicitly

Every value the page relies on by default is set on the element:

| | UI-Kit `caep-h-layout` / `caep-v-layout` | Form layouts |
|---|---|---|
| zones drawn | every zone with content | only zones whose `show*` flag is on |
| grow | none | `growValue: '0, 1, 0'` |
| horizontal alignment | h: start/center/end per zone; v: start | `start` on every zone |
| vertical alignment | `center` | `start` |
| `wrap` (horizontal) | `true` | `false` |

- UI-Kit `grow="center"` is `growValue: '0, 1, 0'`, `grow="end"` is `'0, 0, 1'`: one number
  per zone; a keyword silently becomes `0`.
- The layout property is spelled `centertHorizontalAlignment` (sic); its sibling is
  `centerVerticalAlignment`.
- Clear the placeholder texts form elements bring in (`references/components.md`).

## Expanding `caep-form-control`

It has no element: build `caep-field` + input + `setValidators` from the model's decorators.
`@Aspect({ label })` -> field `label` (i18n link when a key), `hintText`/`hintIcon` -> the field's
properties, `@Validation([...])` -> `setValidators` on the input, `[inputs]="{...}"` -> input
properties. `provideUIKitAspects` applies hidden defaults in the page; set them by hand:

| `template` | Element | Set explicitly |
|---|---|---|
| `text`, `email`, `url`, `tel` | `caep-text-input` | the matching validator |
| `password` | `caep-password-input` | `showToggler: true` |
| `number` / `textarea` | `caep-number-input` / `caep-text-area` | |
| `checkbox` | `caep-checkbox` | `binary: true` |
| `checkbox-group` / `radio-group` | `caep-checkbox-group` / `caep-radio-group` | `options` |
| `switch` / `radio` / `color` | `caep-switch` / `caep-radiobutton` / `caep-color-picker` | |
| `select`, `dropdown` | `caep-select` | `options`, `labelField`, `valueField` |
| `combo` | `caep-combo` | `items` (not `options`), `labelField`, `valueField` |
| `date` | `caep-datetime-picker` | `dateOnly: true`, `showTime: false` |
| `datetime` | `caep-datetime-picker` | `dateOnly: false`, `showTime: true`, `showSeconds: true` |
| `time` | `caep-datetime-picker` | `timeOnly: true`, `dateOnly: false`, `showTime: true`, `showSeconds: true` |
| `treeselect` | none | open point |

`caep-field` ships `label = 'Label'` and no width: set both on every field.

## `caep-form-array`

A `caep-form-group` whose `field` is an array repeats its content per item; inputs inside bind
the item's properties by relative name, and a list inside each item is a nested
`caep-form-group` with a relative `field` (`contacts`). See `references/samples/form-array.md`.

## Validators

| Angular | `setValidators` name | params |
|---|---|---|
| `required` / `requiredTrue` / `email` | same name | |
| `minLength(n)` / `maxLength(n)` | `min-length` / `max-length` | `{ min: n }` / `{ max: n }` |
| `min(n)` / `max(n)` | `min` / `max` | `{ min: n }` / `{ max: n }` |
| `pattern(re)` | `pattern` | `{ pattern: '<source>' }` |
| none | `url`, `alpha-numeric`, `range`, `min-date`, `max-date` | `{ min, max }`, `{ minDate }`, `{ maxDate }` |
| custom validator function | `custom` | `references/uikit-port-logic.md` |
| rule-engine error | `ruleError` | `references/rule-engine.md` |

The `message` is the `@Validation` message; an i18n key stays a link
(`'$i18n:reg.validation.firstNameRequired'`) after `createI18nKey`.

## Control flow

| Template | Form |
|---|---|
| `@if (cond)` | `hidden` property script returning the **negated** condition |
| `@else` / `@switch` | one element per branch, each with its own `hidden` script |
| `@for (x of list)` | container with `field: '$variables.list'` and `repeater: true`; children read `$item.value.<prop>` or bind a relative `field`; `virtualScroll: true` for long lists |
| nested `@for` | inner container with a relative `field` (`variants`) |
| `@defer`, `@empty`, `trackBy` | open point |
