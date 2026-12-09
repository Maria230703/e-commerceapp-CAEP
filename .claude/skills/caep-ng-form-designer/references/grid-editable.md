# Editable grid

Read when the user must edit row data in a `caep-grid`.

| Need | Approach |
|---|---|
| Standard row or cell CRUD with built-in editors and buttons | 1. Native edit mode |
| A bespoke editor inside one cell (custom control, layout, validation) | 2. Column-template editor |

The two can coexist: native editing for most columns, a template for one cell.

## 1. Native edit mode

Grid property **Edit Mode**:

- `row`: an actions column with Edit/Delete; Edit turns the whole row into inputs with
  Save/Cancel.
- `cell`: double-clicking a cell turns that cell into an input.
- `none` (default): read-only.

The editor follows the column **type**: `date`/`datetime` -> date-time picker, `boolean` ->
checkbox, `number` -> number input, `select` -> combo over the column `selectOptions`, anything
else -> text input.

- Set the grid **dataField** when rows have a stable unique key: it makes row identity (and
  `updateRow`) robust. Without it the grid uses object identity.
- Column **Editable** (default on): turn it off to keep an identifier or computed column
  read-only while editing, in both modes.
- **Show Row Edit** / **Show Row Delete** (default on) hide the built-in buttons, e.g. editing
  without deletion. Save/Cancel always appear on a row in edit.

### Custom row actions (row mode only)

Enable **Has Row Actions Template**: a "Row Actions" zone replaces the built-in buttons. Its
context:

| Key | Meaning |
|---|---|
| `$template.rowData.<field>` | the row's data |
| `$template.editing` | `true` while the row is in edit |
| `edit` / `delete` / `save` / `cancel` | callbacks for a control's `clicked` |

Typical: an Edit icon whose `clicked` runs `edit()`, a Delete icon running `delete()`, and,
shown when `$template.editing`, Save/Cancel running `save()`/`cancel()`. Icons need
`selectable: true` (see `references/components.md`).

### Events

| Event | Fires when | Payload |
|---|---|---|
| `valueChanged` | a cell is edited, a row saved, added or removed | full datasource |
| `rowDeleted` | the built-in delete is used | the deleted row |
| `dataChanged` | displayed rows change for any reason: load, paging, sort, filter, reload, edit | current page |

Persist user edits on `valueChanged`: it does not fire on paging, sorting or filtering.

## 2. Column-template editor

1. On the column set `hasTemplate: true`.
2. Put a Field with an input in the column template zone.
3. Set the input's `field` to `$template.rowData.<property>` (nested:
   `$template.rowData.address.city`). The field editor lists the column fields under a
   "Grid Data" group.

The control is bound to the row object by reference: input writes reach the source array with
no event handler. When the row announces its own changes (`onPropertyChange`, every
`BaseEntity`), a change made outside the input (a rule recomputing a total, a script) updates
the cell; a plain object is read once, when the cell is created. Mark computed cells
`readonly` (see `references/rule-engine.md`).

In scripts of elements inside the template the row is `$template.value.rowData` (and
`$template.value.rowData.<property>`).

Limits:

- "Grid Data" lists only `columns[].field`; for a property without a column, type the path in
  code-editor mode on `field`.
- Virtual scroll with in-place row reuse is untested with this pattern.
- Field validation errors show per cell; cross-row validation goes in a function.

Wrong:

```
field = "$template.value.rowData.name"   // script accessor, not the field syntax
field = "$template.rowData"              // whole row instead of a property
caep-form-group field = "$variables.model.items" inside the column template
                                         // the grid creates no FormArray
```
