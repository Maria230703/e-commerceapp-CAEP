# Template: entity details, inline edit

Read when a details page built from `references/template-entity-details.md` edits the entity in place with Edit/Cancel/Save.

## Edit/Cancel toggle (click; invariant)

```javascript
if ($variables.editMode == true) {
  await $functions.getEntity();   // Cancel: reload to discard unsaved changes
}
$variables.editMode = !$variables.editMode;
```

## Save (click; replace the delegate and the messages)

```javascript
$variables.isSubmitting = true;
try {
  await $delegates.updateEntityAsync($variables.entity);   // e.g. updateProductAsync
  $variables.editMode = false;
  $services.messageService.showMessage({ message: 'Entity updated successfully', mode: 'success', title: 'Update entity' });
} catch (ex) {
  $services.messageService.showMessage({ message: ex.message, mode: 'error', title: 'Update entity' });
} finally {
  $variables.isSubmitting = false;
}
```

`isSubmitting` is set before the `await` and reset in `finally`: during the call Save is still visible and `caep-button` does not block repeated clicks, so without the flag each click sends another update. When KPI values must be fresh after saving, reload them before `editMode = false`.

## Property scripts (invariant)

| Element | Property | Script |
|---|---|---|
| Edit/Cancel button | `text` | `return !$variables.editMode ? 'Edit' : 'Cancel';` |
| Edit/Cancel button | `icon` | `return !$variables.editMode ? 'pencil' : 'xmark';` |
| Edit/Cancel button | `disabled` | `return $variables.isSubmitting;` (Cancel must not reload during the update) |
| Save button | `hidden` | `return !$variables.editMode;` |
| Save button | `disabled` | `return !$formGroup.valid \|\| $variables.isSubmitting;` |
| Save button | `loading` | `return $variables.isSubmitting;` |
| every editable input | `disabled` | `return !$variables.editMode;` |

The Save `disabled` tests `valid`, never `invalid`: while an async validator (`custom`) runs the group is `PENDING`, `invalid` is `false` and the button would stay enabled. The script must read `$formGroup.valid` itself so it re-evaluates; the button sits inside the form group (`$formGroup` exists only there).

## Visibility in view and edit mode

| Shown | `hidden` script | Elements |
|---|---|---|
| only in view mode | `return $variables.editMode;` | boolean tags, read-only overlays |
| only in edit mode | `return !$variables.editMode;` | Save, status switches, edit-only hints |
| always, editable only in edit mode | none; `disabled` script instead | text, number, select and other inputs |

Never disable a switch to show a boolean in view mode (it still looks interactive): use the tag/switch pair of `references/template-entity-details.md` (Fields).

## Back navigation

As in `references/template-entity-details.md` (Back to the list): a form button that navigates to the list state, never the toolbar `back`.

## Pitfalls

| Symptom | Cause |
|---|---|
| Save does not persist the edits | the group has no `field` = `$variables.entity`, or the delegate name is wrong |
| Cancel keeps the edited values | `getEntity()` is not awaited before toggling `editMode` |
| Save never enables or disables | its `disabled` script does not read `$formGroup.valid` |
| Two updates for one save | `isSubmitting` not set before the `await` |
| The page opens editable | `editMode` initial value is not boolean `false` |
