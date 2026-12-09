# Rule engine: collections, rows and grid totals

Read when a rule-driven entity holds a collection of rows shown in a grid, with row totals and column totals in the grid footer. Read `references/rule-engine.md` first: prerequisites, attach order and rule errors are there.

## The case: an invoice with lines

- **Entities:** two host `BaseEntity` classes, `Invoice` and `InvoiceLine`. User-edited: `number`, `customer`; per line `description`, `qty`, `unitPrice`, `discountPct`, `vatRate`. Computed (`@observable({ calculated: true })`): per line `net`, `vat`, `gross`; per invoice `totalQty`, `subtotal`, `totalVat`, `total`. `lines` is `@observable({ isCollection: true })`.
- **Rule sets:** one static file per model, both `RuleDTO[]`. `rules/InvoiceLine.json` runs once per line; `rules/Invoice.json` aggregates the collection. Column rules read each line's computed field, not the raw inputs.

```json
[ { "id": "line-net", "name": "line-net", "expression": "[InvoiceLine/net] = [@round]([InvoiceLine/qty] * [InvoiceLine/unitPrice] * (1 - [InvoiceLine/discountPct] / 100), 2)" },
  { "id": "line-vat", "name": "line-vat", "expression": "[InvoiceLine/vat] = [@round]([InvoiceLine/net] * [InvoiceLine/vatRate] / 100, 2)" },
  { "id": "line-gross", "name": "line-gross", "expression": "[InvoiceLine/gross] = [@round]([InvoiceLine/net] + [InvoiceLine/vat], 2)" } ]
```

```json
[ { "id": "total-qty", "name": "total-qty", "expression": "[Invoice/totalQty] = [@sum]([Invoice/lines], 'qty')" },
  { "id": "subtotal", "name": "subtotal", "expression": "[Invoice/subtotal] = [@round]([@sum]([Invoice/lines], 'net'), 2)" },
  { "id": "total-vat", "name": "total-vat", "expression": "[Invoice/totalVat] = [@round]([@sum]([Invoice/lines], 'vat'), 2)" },
  { "id": "total", "name": "total", "expression": "[Invoice/total] = [@round]([@sum]([Invoice/lines], 'gross'), 2)" } ]
```

- **One attach, one context:** attach the invoice, never the lines. The host declares which models live inside which: `provideRuleEngine({ children: { Invoice: ['InvoiceLine'] }, exclusive: true })`; with the `RULE_SET_PROVIDER`, `attachAsync` loads each model's set.
- **Rows come from the host.** A script cannot build an `InvoiceLine`, and a plain object put in the collection is never computed. The host symbol (here `$delegates`) exposes a row factory and a loader that returns a NEW instance per call with lines that are `InvoiceLine` instances:

```ts
public newLine(): InvoiceLine {
  return new InvoiceLine({ description: '', qty: 1, unitPrice: 0, discountPct: 0, vatRate: 22 });
}
public async getInvoiceByIdAsync(id: string): Promise<{ invoice: Invoice }> { /* ... */ }
```

## Form functions

Variable `invoice`: type `object`, `ref` `Invoice`; the page `init` event calls `getEntity`.

```javascript
// getEntity(invoiceId: string), async
const response = await $delegates.getInvoiceByIdAsync(invoiceId);
await $rules.attachAsync(response.invoice);
$variables.invoice = response.invoice;

// addLine()
$variables.invoice.lines = [...$variables.invoice.lines, $delegates.newLine()];

// removeLine(row: object)
$variables.invoice.lines = $variables.invoice.lines.filter(l => l !== row);
```

Add and remove by assigning a new array: the engine tracks it. `push` works too, but a row pushed already filled in is computed only after `$rules.touch($variables.invoice)` or the next write in it.

## The grid

- `data` is a property script: `return $variables.invoice?.lines ?? [];`.
- An input in a column template bound to `$template.rowData.<field>` follows its row entity: a rule that recomputes `net` updates the cell.
- Computed columns are `readonly`; `align: end` and a number input without buttons read well.
- The remove button sits in a column template: `$functions.removeLine($template.value.rowData)` (the row of the button).
- A variable may hold the collection itself (`$variables.lines = invoice.lines`, as grid data); its rows announce changes as `lines[1].field`.
- A field of a row may hold `null` from `@caep/rule-engine` 3.17.0 (earlier `attach` threw `Cannot read properties of null (reading 'prototype')`).

## Totals in the footer

1. With `setGridColumns`, enable `hasFooterTemplate` on each column with a total. A zone named after the column header plus "Footer" (e.g. "Qty Footer") appears under the column.
2. Read its id from the grid's `zones` in `readFormStructure` and pass it as the zone to `createElement`.
3. In it, a `caep-form-group` with `field` = `$variables.invoice` and inside a readonly input with the PLAIN name (`subtotal`). Never bind the footer input to `$variables.invoice.subtotal`: a nested global path is not read when the control is created and the cell starts empty.
4. A `caep-text` before the group, in the same zone, labels the cell.

## Limits

- Tried with ONE level of collection. Not tried: a collection inside a collection, more than 100 rows (the grid pages at 100 unless the paginator is removed), entities read through GraphQL, nested entities outside a collection.
- The page context forwards only the changes of the entity held by a variable: a property SCRIPT bound to a field of a row is not re-evaluated when a rule writes it. Rule-error validators on row controls are not affected.
- Computed flags are entity fields: they must not travel to the server with the DTO.
