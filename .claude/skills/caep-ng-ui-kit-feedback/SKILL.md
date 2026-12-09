---
name: caep-ng-ui-kit-feedback
description: "Usage of UI Kit feedback and interactive components: Dialog, Dynamic Dialog, Toast, Messages, Message Dialog, Button, Zoom Pan, Drag & Drop, Overlay and Context Menu. Use when giving user feedback, opening dialogs or adding interactions."
---

Use Feedback components for dialogs, notifications, messages, and user interactions.

## Dialogs

- **Dialog** (`caep-dialog`): Declarative modal dialog in the template.

Inputs: `headerText`, `modal`, `closable`, `closeOnEscape`, `closeOnOutsideClick`, `draggable`, `resizable`, `maximizable`, `position`, `appendTo`, `showHeader`, `class`, `style`, `maskStyleClass`.
Signals: `visible`, `payload`.
Outputs: `opened`, `closed`, `dragged`, `maximized`, `resized`.

```html
<caep-button text="Open" (clicked)="dialog.visible.set(true)" />

<caep-dialog #dialog headerText="Details" [modal]="true" [closable]="true">
  <caep-v-layout [spacing]="2">
    <caep-text>Dialog content</caep-text>
    <caep-button text="Close" (clicked)="dialog.visible.set(false)" />
  </caep-v-layout>
</caep-dialog>
```

To open/close programmatically, use `CaepDialogService`:

```typescript
constructor(private dialogService: CaepDialogService) {}

openDetail() {
  this.dialogService.openDialog('detail-dialog', { id: 123 });
}
```


- **Dynamic Dialog** (`caep-dynamic-dialog`): Runtime dialog that loads a component dynamically. Prefer this over the declarative `caep-dialog` + `#templateRef` + `viewChild` pattern when the dialog must be opened purely programmatically (e.g. from a method, not from a template button) — it avoids wiring a template reference just to call `.visible.set(true)`.

Opened via `CaepDialogService.openDynamicDialog(componentType, options, contentOptions?, injector?)` → returns `Observable<TValue | undefined>` that emits once, when the dialog closes (`undefined` if dismissed via the close icon/escape/outside click without calling `close()`).

`options: CaepDynamicDialogOptions` — **note it has `header`, not `headerText`** (the declarative `<caep-dialog>` uses `headerText`; the two are inconsistent, don't mix them up):
`appendTo?`, `closable?` (default `true`), `closeOnEscape?`, `draggable?`, `focusOnShow?`, `header?`, `maximizable?`, `resizable?`, `style?: Record<string,string>`. There is no `modal` option — dynamic dialogs are always modal.

`contentOptions` is a plain object of the content component's own `input()`/`@Input()` values (its keys must match the component's inputs) — this is how you pass data in (there is no `payload` signal like the declarative dialog).

**The content component contract** — must be standalone and `extends CaepDynamicDialogContentDirective<TValue>`:

```typescript
// confirm-elevate.component.ts
import { Component, signal } from '@angular/core';
import { CaepDynamicDialogContentDirective, CaepVerticalLayoutComponent, CaepButtonComponent } from '@caep/ng-ui-kit';

@Component({
  selector: 'app-confirm-elevate',
  standalone: true,
  imports: [CaepVerticalLayoutComponent, CaepButtonComponent],
  templateUrl: './confirm-elevate.component.html',
})
export class ConfirmElevateDialogComponent extends CaepDynamicDialogContentDirective<boolean> {
  protected confirm(): void {
    this.close(true);   // resolves the caller's subscribe() with true
  }
  protected cancel(): void {
    this.close(false);  // resolves with false — omit the arg to resolve with undefined
  }
}
```

Calling it from the opener:

```typescript
constructor(private dialogService: CaepDialogService) {}

openDetail() {
  this.dialogService.openDynamicDialog(ConfirmElevateDialogComponent, {
    header: 'Edit customer',
    closable: true,
  }, { customerId: 123 }).subscribe(result => {
    // result: TValue | undefined
  });
}
```

Inherited from `CaepDynamicDialogContentDirective`: `close(data?: TValue)` (closes and emits), `confirmClose(data)` (override to gate closing — e.g. ask "discard changes?" — return `false`/a `Promise<false>` to block), `maximize()`, `resizeEnd()`, `ready` output (fires after the content's `ngAfterViewInit`).


## Notifications and messages

- **Toast** (`caep-toast`): Toast notifications (temporary, screen corner).

Inputs: `key`, `position`, `timeout`.
Output: `closed`.

Show toasts via `CaepMessageService`:

```typescript
this.messageService.showToast({
  title: 'Success',
  message: 'Operation completed',
  mode: 'success',
});
```

```html
<!-- In shell template -->
<caep-toast position="top-right" [timeout]="3000" />
```

Every `caep-toast` registers with `CaepMessageService` under its `key`, and each toast goes to one of them only: the last registered with its key. A page can have its own `<caep-toast />` next to the shell's: while the page exists it shows the toasts without key, then the shell's one takes over again. Toasts reach only `caep-toast`: a PrimeNG `<p-toast>` placed directly in the app does not receive them.


- **Messages** (`caep-messages`): Inline message list (persistent on page).

Inputs: `key`, `isClosable`.
Output: `closed`.

```html
<caep-messages key="form-messages" [isClosable]="true" />
```


- **Message Dialog** (`caep-message-dialog`): Alert/Confirm dialog.

Driven by `CaepMessageService`:

```typescript
// Alert
this.messageService.showAlert({
  header: 'Warning',
  message: 'This operation cannot be undone',
  icon: 'warning',
});

// Confirm
this.messageService.showConfirm({
  header: 'Confirm',
  message: 'Do you want to delete this item?',
  okLabel: 'Delete',
  cancelLabel: 'Cancel',
  onConfirm: () => this.deleteItem(),
});
```

Inputs: `key`, plus the defaults of the options (`header`, `message`, `icon`, `okLabel`, `cancelLabel`, `position`, ...).
Outputs: `accepted`, `rejected`, `closed`.

The `key` of the options picks the `caep-message-dialog` with the same `key` (none matches none). As for toasts, when more have it only the last registered shows the dialog, and the previous one takes over when it is destroyed. `closeDialog(options)` closes the dialog opened with that very options object, without running its callbacks.


## Interactive components

- **Button** (`caep-button`): Button with multiple variants.

Inputs: `text`, `icon`, `iconPosition`, `mode` (`primary`/`secondary`/`success`/`info`/`warn`/`danger`/`help`), `fillMode` (`solid`/`outlined`/`flat`/`raised`), `size`, `type`, `rounded`, `tonal`, `loading`, `loadingIcon`, `badge`.
Output: `clicked`.

```html
<!-- Primary -->
<caep-button text="Save" mode="primary" fillMode="solid" (clicked)="save()" />

<!-- Secondary -->
<caep-button text="Cancel" mode="secondary" fillMode="outlined" (clicked)="cancel()" />

<!-- Icon only -->
<caep-button icon="trash" mode="danger" fillMode="flat" (clicked)="delete()" />

<!-- Loading -->
<caep-button text="Submit" mode="primary" [loading]="isSaving" (clicked)="submit()" />
```


- **Zoom Pan** (`caep-zoom-pan`): Interactive zoom/pan area.

Inputs: `minZoom`, `maxZoom`, `zoomStep`, `wheelZoomStep`, `pannable`, `zoomOnWheel`, `requireCtrlForZoom`.
Output: `transformChange`.

```html
<caep-zoom-pan [minZoom]="0.5" [maxZoom]="3" [pannable]="true">
  <img [src]="imageUrl" />
</caep-zoom-pan>
```


## Drag & Drop

Use CDK-based directives for drag and drop:

- `[caepDrag]`: Makes an element draggable
- `[caepDropList]`: Defines a drop zone with automatic grouping
- `[caepDragPlaceholder]`: Placeholder template shown during drag

```html
<div caepDropList groupName="items" (cdkDropListDropped)="onDrop($event)">
  @for (item of items; track item.id) {
    <div [caepDrag]="item">{{ item.name }}</div>
  }
</div>
```


## Overlay and Context Menu

- **Overlay** (`[caepOverlay]`): Template-based overlay panel. Opens on click, closes on outside click.

```html
<caep-button text="Options" [caepOverlay]="optionsPanel" />

<ng-template #optionsPanel>
  <caep-v-layout [spacing]="1">
    <caep-button text="Edit" fillMode="flat" (clicked)="edit()" />
    <caep-button text="Delete" fillMode="flat" mode="danger" (clicked)="delete()" />
  </caep-v-layout>
</ng-template>
```

- **Context Menu**: Open a context menu programmatically via `CaepContextMenuService`:

```typescript
onRightClick(event: MouseEvent) {
  this.contextMenuService.open(event, {
    items: [
      { label: 'Copy', icon: 'copy', command: () => this.copy() },
      { label: 'Paste', icon: 'paste', command: () => this.paste() },
    ]
  });
}
```
