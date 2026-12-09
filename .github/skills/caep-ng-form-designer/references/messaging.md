# Messaging

Read when giving feedback, confirmations or modal content with Message, Message Dialog, Dialog
or Toast. Options of the `$services` calls and a full insert-in-dialog example are in
`references/services.md`.

| Need | Component |
|---|---|
| Non-blocking feedback next to the related content | Message |
| A clear question with an explicit answer (critical or irreversible action) | Message Dialog |
| Modal form, detail, summary or short wizard | Dialog |
| Short temporary notification (saved, sent, sync) | Toast |

## The application's hosts

`$services.messageService` is the application's message service. The generated application
already hosts its toasts (`caep-toast` in `app.component.html`), its message dialog
(`caep-message-dialog`) and its key-less inline messages (`caep-messages` in the shell), so
toasts, alerts and confirms from the form look the same as on every other page. Add no
`caep-toast` or `caep-message-dialog` to the form: it would take over the application's one
while the form is open, with its own look. Check toasts and dialogs in the running application;
when one does not appear there, the application lacks the host: report it, do not add one to the
form.

## Message

- No child elements. Use `isClosable` only when hiding it makes sense.
- Driven from a script: give the element a `key` and call
  `$services.messageService.showMessage({ key, mode, title, message })` with the same key; place
  it above the region it is about. Without a `key` the message goes to the shell's messages, at
  the top of every page: only for what concerns the whole page.
- Remove it with `clearMessagesByKey(key)` or `clearMessages()`. Not `removeMessages()`: it
  leaves the banner on screen.

## Message Dialog

- Shown from a script, never by a property, in the application's message dialog.
- `$services.messageService.showConfirm({ message, okLabel, cancelLabel, onConfirm, onCancel })`
  for two buttons, `showAlert({ message, okLabel })` for one. The call returns at once: the
  follow-up action goes in `onConfirm`.
- Confirm only what cannot be undone. Labels name the outcome (`Delete game` / `Cancel`), not
  `OK` / `Yes`.

## Dialog

- Content goes in the `content` zone. The `footer` zone exists only when `hasFooterTemplate`
  is enabled.
- Opened by a script through its **`id` property**, never its `name`. Set every Dialog `id`
  explicitly: an empty id becomes random and cannot be opened.

```js
// clicked of the opening button (dialog id = "case-detail")
$services.dialogService.openDialog('case-detail', { caseId: $variables.selected.id });
```

```js
// clicked of a button inside the dialog
$dialog.close();
```

- `$dialog.close()` and `$dialog.payload` exist only in scripts of elements inside the dialog.
  In functions or outside it: `$services.dialogService.closeDialog('case-detail')`.
- The second argument of `openDialog` is read inside as `$dialog.payload` and survives the
  close: always pass one when the dialog opens from several places.
- `closed` fires on every close, close icon and Escape included: reset drafts there, not only
  on the Cancel button.
- Never use `hidden` to show or hide a Dialog: it only decides whether the dialog is created.
- Use `draggable`, `resizable`, `maximizable` only when needed; keep `closeOnEscape` and
  `closeOnOutsideClick` consistent across similar screens.

## Toast

- Shown with `$services.messageService.showToast({ mode, title, message, duration })`, in the
  application's toast. It outlives the form: "Saved" before navigating away is still seen.
- The outcome of an action the user just did: `success` after a save, `error` for a transient
  failure. A page left degraded gets a Message instead.
- Match `duration` to the text length; an error the user must act on goes to a Message Dialog,
  long instructions to a Message.
