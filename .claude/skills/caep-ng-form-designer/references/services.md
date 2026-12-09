# $services and $dialog: dialogs

Read when a script opens, closes or fills a `caep-dialog`. For toasts, alerts, confirms, inline messages, number and date formatting and the theme, read `references/services-2.md`.

## `$services`

Built in, available in every script (events, property scripts, functions, validators). It has exactly five members:

| Member | Use |
|---|---|
| `dialogService` | open and close `caep-dialog` elements, read their payload |
| `messageService` | alert, confirm, inline messages, toasts |
| `numberService` | locale-aware number, currency, percent |
| `dateTimeService` | locale-aware dates, distances, timezones |
| `lightDarkService` | read and switch the light/dark theme |

Always in scope too: `$utils` (`interpolate`, `interpolateArray`, `getNameAvatar`, `getDateAgo`, `highlight`), `$i18n.get(key, params?)`, `$getComponent(id, index?)`. `$datasource`, `$delegates`, `$navigation`, `$rules` are registered by the host, not built in.

When every `$services.*` call fails, `$services` itself could not be resolved: the host must provide the message service (it is not provided in root).

`$dialog` exists only in the scripts of elements inside a `caep-dialog`: never in functions or outside the dialog.

## API

| Call | Behaviour |
|---|---|
| `$services.dialogService.openDialog(id, payload?)` | opens the dialog whose `id` PROPERTY is `id`; a truthy payload replaces the old one |
| `$services.dialogService.closeDialog(id)` | closes it; unknown id: logs `Dialog '<id>' not found`, does nothing |
| `$services.dialogService.getDialogPayload(id)` | current payload, `undefined` for an unknown id |
| `$dialog.close()` / `$dialog.payload` | the same, for the own dialog |

`openDynamicDialog` and `isDynamicDialogOpened` need an Angular component class: unusable from a script.

## `id` is not `name`

`openDialog` uses the dialog's `id` property, never its element `name` (`name` is for the tree, `$getComponent`, the tools). Always set `id` explicitly, kebab-case and specific to the form (`new-customer`, not `dialog1`): an empty `id` becomes a random runtime id and no script can open the dialog. `openDialog` with an unknown id does not fail: the request is kept pending, so a wrong id looks like "the button does nothing".

## `hidden` and pending requests

| Setup | Result |
|---|---|
| `hidden` false | dialog created and registered CLOSED: nothing shown |
| `hidden` true | dialog not created; an `openDialog` for it stays pending and runs when `hidden` becomes false |

Open only through the service. Use `hidden` only to not instantiate a dialog yet (permission, feature flag, heavy content), never as an open/close switch. Pending requests are discarded when the page loads another form or is destroyed: never call `openDialog` for an id the same form does not define.

## One dialog service per page

Each `caep-page` has its own `dialogService`, and a form shown in a `caep-widget` is a page of its own. The outer page cannot open a dialog that sits inside a widget: put the dialog in the outer page, or open it from a script of the widget. The same `id` in several widgets does not conflict.

## Payload and events

- Sticky: closing does not clear it, and `openDialog(id)` without a payload (or a falsy one) keeps the previous one. When the dialog opens from several places, always pass a payload, even `{}`.
- A new payload replaces the old one entirely (no merge).
- `$event` of `opened` and `closed` is `{}`, never the payload: read `$dialog.payload`.
- No return value: write the result to a variable before closing.
- `closed` fires for `closeDialog`, `$dialog.close()`, the close icon, Escape (`closeOnEscape`) and outside click (`closeOnOutsideClick`); the last three may fire it more than once. Put cleanup (reset a draft) in `closed`, idempotent, not only on Cancel.

## Building the content with the tools

- Children go in zone `content`; zone `footer` exists only with `hasFooterTemplate: true`.
- The dialog's children are invisible to the tools while the designer does not show the dialog (always after a `setPreviewMode` round trip or selecting another element): `readFormStructure` lists the dialog without children and `setProperty`, `setEventScript`, `setPropertyScript` answer `Element "<name>" not found`. `createElement` into the dialog still works.
- Before creating or editing inside a dialog, select it with a harmless write on the dialog itself (`setProperty` of its current `headerText`); repeat after every preview round trip. Then `readFormStructure` and check every child is listed; if the dialog still shows none, do not report it built: tell the user.
- A child container must exist before its own children.

## Example: insert in a dialog, list stays visible

Variables: `customers` (array, `[]`), `draftName`, `draftEmail` (string, `""`).

```javascript
// openNewCustomer()
$variables.draftName = ''; $variables.draftEmail = '';
$services.dialogService.openDialog('new-customer');

// saveCustomer()
if (!$variables.draftName) {
  $services.messageService.showToast({ mode: 'warn', title: 'Missing data', message: 'Name is required' });
  return;
}
$variables.customers = [...$variables.customers, { name: $variables.draftName, email: $variables.draftEmail }];
$services.dialogService.closeDialog('new-customer');

// resetDraft()
$variables.draftName = ''; $variables.draftEmail = '';
```

```text
caep-page
  caep-vertical-layout root
    caep-button new-customer-btn   clicked: $functions.openNewCustomer();
    caep-grid customers-grid       data script: return $variables.customers;
  caep-dialog new-customer-dialog  id: new-customer, headerText, hasFooterTemplate: true,
                                   closed: $functions.resetDraft();
    [content] caep-text-input field $variables.draftName / $variables.draftEmail
    [footer]  caep-button cancel-btn (fillMode outlined)  clicked: $dialog.close();
              caep-button save-btn                        clicked: $functions.saveCustomer();
```

- The dialog sits at the page root, outside the layout of the list: the list stays rendered and updates behind the modal.
- Functions close with `closeDialog('new-customer')` because `$dialog` does not exist there.
- Assign a new array so the grid's `data` script sees the change.
- To edit a row, pass it as payload (`openDialog('new-customer', { row })`) and read `$dialog.payload.row`.
