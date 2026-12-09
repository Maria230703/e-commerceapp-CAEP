# Form controls

Read when adding or configuring Text Input, Text Area, Number Input, Password Input, Select,
Combo, Checkbox, Checkbox Group, Radio Button, Radio Group, Switch, Datetime Picker, Color
Picker, Field, Code Editor or HTML Editor.

## Field wrapper

Every input that needs a label, a hint or validation messages sits inside a **Field**
(`caep-field`). Field is for data-collection controls only, never a generic visual container.
The binding of the group and of each field's relative `field` follows the core rules.

**Field has no default width**: the input inside collapses to its minimum content width. Put
the Field in a Grid Layout Column or a layout that gives it width, or set `width: 100%` on it.

```
Form (caep-form-group, field = $variables.user)
  Grid Layout
    Row
      Column (size: 6) -> Field -> Text Input (field = firstName)
      Column (size: 6) -> Field -> Text Input (field = lastName)
```

## Choosing a control

- **Select** for a small fixed list; **Combo** for a large, dynamic or remote-search list.
- **Number Input** never for codes with leading zeros: use Text Input.
- **Radio Group** for few exclusive options; a standalone **Radio Button** only for a
  hand-built exclusive group.
- **Switch** for an immediate on/off setting; **Checkbox** for consents and legal flags.
- **Code Editor** is Form-Designer-only: syntax-highlighted scripts, JSON, technical config. It
  is selectable (see `references/components.md`). **HTML Editor** for rich text.

## Validators

Validation rules go on the input element (its Validation tab) as the core rules say. Do not
simulate validation with a Text bound to a function or a script that re-checks required,
length, range, format or email: the validator keeps the rule, the message and the form state
(`valid`, `dirty`, `touched`) together. Use a script check only for what no built-in or
`custom` validator expresses. `listValidators` gives the available names.

| Need | Name | `params` |
|---|---|---|
| Mandatory | `required` (`requiredTrue` for a checkbox that must be checked) | none |
| Email | `email` | none |
| Length | `min-length` / `max-length` | `{ min: n }` / `{ max: n }` |
| Value range | `min` / `max` | `{ min: n }` / `{ max: n }` |
| Regex | `pattern` | `{ pattern: '<source>' }` |
| Cross-field or custom logic | `custom` | `{ name: '<errorKey>', script: '<body>' }` |
| Error held in a model field (rule engine) | `ruleError` | `{ field: '<errorField>', key?: '<errorKey>' }` |

- The Field shows the validator `message` automatically. For multilingual forms the message is
  an i18n key (`$i18n:...`, see `references/i18n.md`). `ruleError`: see
  `references/rule-engine.md`.
- Gate a submit/next Button placed inside the `caep-form-group` with its `disabled` property
  script `return !$formGroup.valid;`, not with boolean expressions over variables.
- A Button outside the group (page-level Save, a group bound to an array of rows) reaches the
  group through the group's `id` property:

```js
const group = $getComponent('<group-id>');
group.highlightsErrors();   // shows errors on fields nobody touched
if (!group.valid) return;
```
