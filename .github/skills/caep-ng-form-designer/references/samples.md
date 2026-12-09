# Sample forms

Read when a request resembles a known form shape and you want to see how a working form
structures its elements, variables, functions and scripts.

The samples are inspiration only. Extract the pattern, then build a new form for the user's
context: never copy a sample 1:1 (layout, texts, data, scripts or style). Trees are abbreviated:
"same pattern" stands for repeated siblings. Some samples keep page state in several primitive
variables or validate by hand; where they differ from the core rules, the core rules win.

| File | What it shows | Look at it when |
|---|---|---|
| `references/samples/tris.md` | Game state in one `object` variable replaced as a whole; property scripts reading it directly so they refresh on every move | a page has interactive state that many elements display |
| `references/samples/master-detail-form.md` | Repeater list selecting an item, `caep-form-group` bound to the selection, data loaded in the page `init` event | a list with the selected record edited beside it |
| `references/samples/form-array.md` | `caep-form-group` over an array with a nested list (`contacts`), add/remove by reassignment, `$item.parent`, filter and paginator | editing a list of records, each with a sub-list |
| `references/samples/data-grid.md` | Grid whose `data` is a function (paging, sorting, filtering), cell templates, popover row edit, `$getComponent(...).refresh()/reload()/updateRow()` | a large table, custom cells, or editing a row outside the grid's own edit mode |
| `references/samples/dialogs-messages-demo.md` | Dialogs opened by id with a payload, `$dialog`, confirm/alert, toasts, keyed inline messages | feedback, confirmations or modal forms |
| `references/samples/dashboard-meteo.md` | Async load on `init`, select with server search and option template, ghost-item loading state, card repeater, breadcrumb history, API key behind a server proxy | a self-contained page that loads remote data |
| `references/samples/meteo-widget.md` | A form embedded with `caep-widget`; the widget reads `$parameters` and reloads in `parametersChanged` | one form inside another, or a form driven by parameters |
| `references/samples/rule-engine-invoice.md` | Entity loaded by a host delegate and attached to `$rules`, editable grid cells, computed readonly columns, totals in the grid footer | a document with row and column calculations |

The shape of a whole page (dashboard, browse, detail, edit, wizard) is not a sample: start from
the quick-search or entity-details template.
