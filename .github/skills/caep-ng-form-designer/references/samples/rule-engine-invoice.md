# Sample: invoice computed by the rule engine

Read when a master/detail document has row and column calculations done by the rule engine
(`$rules`). The host must register `$rules` and a symbol that builds the entities (`$delegates`
here, with `getInvoiceByIdAsync` and `newLine`): see `references/rule-engine.md`.

## What it shows

- Loading: the delegate returns a new entity instance, `$rules.attachAsync` attaches it once
  (the lines live in the invoice's context), and only then is it assigned to the variable.
- A `caep-grid` over `$variables.invoice.lines`: editable cells bound to
  `$template.rowData.<field>`, computed cells (net, VAT, gross) `readonly` and recomputed by the
  rules.
- Column totals in the grid **footer** (`hasFooterTemplate`): one `caep-form-group` bound to
  `$variables.invoice` per footer cell, holding a readonly input on the total field.
- Rows are added and removed by reassigning the array, with a row built by the delegate (a plain
  object would never be computed by the rules).

## Variables

| Name | Type | Initial value |
|---|---|---|
| `invoice` | object | `{}` |

## Functions

**`getEntity(invoiceId: string)`** async void

```ts
const response = await $delegates.getInvoiceByIdAsync(invoiceId);
await $rules.attachAsync(response.invoice);
$variables.invoice = response.invoice;
```

**`addLine()`** void

```ts
$variables.invoice.lines = [...$variables.invoice.lines, $delegates.newLine()];
```

**`removeLine(row: object)`** void

```ts
$variables.invoice.lines = $variables.invoice.lines.filter(l => l !== row);
```

## Columns

Nine columns: `description`, `qty`, `unitPrice`, `discountPct`, `vatRate` (editable), `net`,
`vat`, `gross` (computed), `actions`. Every column has `hasTemplate: true`, `disableSort: true`;
numeric ones `type: "number"`, `align: "end"`. The four totalled columns add the footer:

```json
{ "name": "qty", "field": "qty", "header": "Qty", "align": "end", "type": "number",
  "hasTemplate": true, "editable": true, "disableSort": true, "width": "70px",
  "hasFooterTemplate": true }
```

## Tree

- `caep-page` (init: `await $functions.getEntity('demo');`)
  - **main** `caep-vertical-layout` (document look through `class` and `customCss`)
    - **title** `caep-title` (text: `INVOICE`)
    - **issuer** `caep-text` (issuer name and address)
    - **headerGroup** `caep-form-group` (field: `$variables.invoice`)
      - **headerRow** `caep-horizontal-layout`
        - `caep-field` (label: `Number`) > `caep-text-input` (field: `number`)
        - `caep-field` (label: `Bill to`) > `caep-text-input` (field: `customer`)
    - **linesGrid** `caep-grid` (data: `return $variables.invoice?.lines ?? [];`)
      - **descInput** `caep-text-input` (field: `$template.rowData.description`)
      - **qtyInput** `caep-number-input` (field: `$template.rowData.qty`)
      - **footerQtyLabel** `caep-text` (text: `Quantity`)
      - **footerQtyGroup** `caep-form-group` (field: `$variables.invoice`)
        - **footerQtyInput** `caep-number-input` (field: `totalQty`, readonly: `true`)
      - `priceInput`, `discountInput`, `vatRateInput`: same as `qtyInput`
      - **netInput** `caep-number-input` (field: `$template.rowData.net`, readonly: `true`);
        same for `vatInput`, `grossInput`
      - footer label + group for net (`subtotal`), VAT (`totalVat`), gross (`total`): same as qty
      - **removeButton** `caep-button` (text: `Remove`;
        clicked: `$functions.removeLine($template.value.rowData);`)
    - **buttonsRow** `caep-horizontal-layout`
      - `caep-button` (text: `Add line`, icon: `add`; clicked: `$functions.addLine();`)
      - `caep-button` (text: `Load demo invoice`; clicked: `await $functions.getEntity('demo');`)
      - `caep-button` (text: `Load empty invoice`; clicked: `await $functions.getEntity('empty');`)
    - **paymentNote** `caep-text` (payment terms)
