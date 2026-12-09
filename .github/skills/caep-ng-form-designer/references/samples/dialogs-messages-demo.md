# Sample: dialogs and messages

Read when a page needs dialogs with a payload, confirm/alert, toasts or inline messages
(a support-ticket queue that uses every messaging component).

## What it shows

- Two `caep-dialog` opened by their `id` property with a payload:
  `$services.dialogService.openDialog('ticket-detail', { ticket })`; elements inside read
  `$dialog.payload` and close with `$dialog.close()`; functions close with
  `dialogService.closeDialog('<id>')`.
- The form dialog binds a `caep-form-group` to a draft variable and resets it in the dialog's
  `closed` event.
- `showConfirm` / `showAlert` render in the application's `caep-message-dialog`, toasts in its
  `caep-toast`: the form adds neither.
- Two inline `caep-message` addressed by `key` (`queue`, `new-ticket`), refreshed with
  `clearMessagesByKey` then `showMessage`.
- The grid's `data` is `return $variables.tickets;`; every change reassigns `tickets`.
- The draft check in `createTicket` is hand-written; in a new form it belongs in
  `setValidators`.

## Variables

| Name | Type | Initial value |
|---|---|---|
| `tickets` | array | 6 items `{ id: 'T-1042', customer, subject, priority: 'High', status: 'Open', opened: '2026-10-06', description }` |
| `newTicket` | object | `{ customer: '', subject: '', priority: 'Medium', description: '' }` |

## Functions

**`openDetail(ticket)`**: `$services.dialogService.openDialog('ticket-detail', { ticket });`

**`deleteTicket(id)`**: reassigns `tickets` without it, calls `refreshQueueMessage()`, shows a
success toast (`duration: 4000`).

**`askDelete(ticket)`**

```ts
$services.messageService.showConfirm({
  header: 'Delete the ticket?',
  message: `Ticket ${ticket.id} of ${ticket.customer} will be deleted permanently.`,
  icon: 'fa fa-triangle-exclamation',
  okLabel: 'Delete', okIcon: 'trash', cancelLabel: 'Cancel',
  onConfirm: () => { $functions.deleteTicket(ticket.id); }
});
```

**`refreshQueueMessage()`**

```ts
$services.messageService.clearMessagesByKey('queue');
const open = $variables.tickets.filter(t => t.status !== 'Resolved');
const urgent = open.filter(t => t.priority === 'High');
if (open.length === 0) {
  $services.messageService.showMessage({ key: 'queue', mode: 'success', title: 'Queue empty',
    message: 'No open tickets.', closable: false });
  return;
}
$services.messageService.showMessage({ key: 'queue', mode: urgent.length > 0 ? 'warn' : 'info',
  title: "Today's queue", message: `${open.length} open, ${urgent.length} high priority.`,
  closable: false });
```

**`resolveTicket(id)`**: `showConfirm` whose `onConfirm` reassigns `tickets` with the status
changed, calls `dialogService.closeDialog('ticket-detail')`, `refreshQueueMessage()` and a toast.

**`createTicket()`**

```ts
const draft = $variables.newTicket;
$services.messageService.clearMessagesByKey('new-ticket');
if (!draft.customer || !draft.subject || draft.subject.trim().length < 5) {
  $services.messageService.showMessage({ key: 'new-ticket', mode: 'error', title: 'Missing data',
    message: 'Choose the customer and a subject of at least 5 characters.', closable: false });
  return;
}
const created = { id: `T-${1042 + $variables.tickets.length}`, customer: draft.customer,
  subject: draft.subject.trim(), priority: draft.priority || 'Medium', status: 'Open',
  opened: new Date().toISOString().slice(0, 10), description: draft.description };
$variables.tickets = [created, ...$variables.tickets];
$variables.newTicket = { customer: '', subject: '', priority: 'Medium', description: '' };
$services.dialogService.closeDialog('new-ticket');
$functions.refreshQueueMessage();
```

**`exportTickets()`**: `showAlert({ header, message, icon: 'fa fa-circle-info', okLabel, okIcon })`.

## Tree

- `caep-page` (complete: `$functions.refreshQueueMessage();`)
  - `caep-vertical-layout`
    - `caep-title` (text: `Customer support`, icon: `headset`)
    - `caep-horizontal-layout`
      - `caep-button` (text: `New ticket`, icon: `plus`; clicked:
        `$services.messageService.clearMessagesByKey('new-ticket'); $services.dialogService.openDialog('new-ticket', {});`)
      - `caep-button` (text: `Export list`, fillMode: `outlined`; clicked: `$functions.exportTickets();`)
    - `caep-message` (key `queue`)
    - `caep-grid` (data: `return $variables.tickets;`; 6 columns, priority and status with templates)
      - `caep-tag` (text: `return $template.value.rowData.priority;`), same for status
  - `caep-dialog` (id `ticket-detail`)
    - `caep-vertical-layout`
      - `caep-title` (text: `return $dialog.payload && $dialog.payload.ticket ? $dialog.payload.ticket.subject : '';`)
      - `caep-horizontal-layout` > two `caep-tag` (priority, status), same pattern
      - two `caep-text` (meta line, description), same pattern
    - `caep-button` (footer; text: `Close`; clicked: `$dialog.close();`)
    - `caep-button` (footer; text: `Mark resolved`; hidden when the payload status is resolved;
      clicked: `$functions.resolveTicket($dialog.payload.ticket.id);`)
  - `caep-dialog` (id `new-ticket`; closed: resets `$variables.newTicket`)
    - `caep-vertical-layout`
      - `caep-message` (key `new-ticket`)
      - `caep-form-group` (field: `$variables.newTicket`)
        - `caep-field` (label: `Customer`) > `caep-select` (field: `customer`, options `[{ label, value }]`)
        - three more fields, same pattern: `subject` (text input), `priority` (select),
          `description` (text area)
    - `caep-button` (footer; text: `Cancel`; clicked: `$dialog.close();`)
    - `caep-button` (footer; text: `Create ticket`; clicked: `$functions.createTicket();`)
