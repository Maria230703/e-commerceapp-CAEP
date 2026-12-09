# Types, variables and parameters

Read when defining a custom type, a variable or a parameter, when a binding or type is rejected, or before writing a property script that shows variable state. Binding a host DTO is in `references/dto-binding.md`.

## Model or page state

A value that would be part of the payload sent to the server is a property of the model's type. Everything else is page state in its own variable: `isSubmitting`, `activeStep`, a filter, a selection. Never one variable per model field: without the object there is no `caep-form-group`, no group validation, no dirty/touched state, no reset.

```text
type UserRegistration  {"type":"object","properties":{
  "firstName":{"type":"string"},"lastName":{"type":"string"},"email":{"type":"string"}}}
variable user          type object, ref UserRegistration
caep-form-group field "$variables.user"  >  inputs field "firstName", "lastName", "email"
```

## Type schemas: never `$ref`

The designer's JSON Schema parser does not support `$ref`; it fails at runtime with `Refs should have been resolved by the resolver!`. Inline every nested object inside `properties` or `items`:

```json
{ "type": "array", "items": { "type": "object", "properties": {
  "field1": { "type": "string" }, "field2": { "type": "number" } } } }
```

## Variable types

| `type` | `ref` | Notes |
|---|---|---|
| `string`, `number`, `integer`, `boolean`, `date`, `null` | none | `initialValue` as usual |
| `object` | the custom or host type name | `ref` omitted = untyped object |
| `array` | a primitive (`string`, `number`, `boolean`) or a type name | `initialValue: []` works |

`method` and `void` are only for function parameters and return types, never for variables.

## Parameters

A parameter is supplied by whoever opens the form, read as `$parameters.<name>` (`createParameter`, `updateParameter`, `deleteParameter`, `listParameters`).

- `type` and `ref` follow the variable rules; `value` is the default when nothing is supplied.
- The name has no spaces.
- `usage: "Key"` marks the key of the record the form is about (default `Parameter`).
- A form published as an FCM Visual exposes parameters as inputs/configuration and variables as outputs: declare them before publishing.

## Conventions

| Topic | Use | Never |
|---|---|---|
| Visibility | `hidden` (boolean or script; invert: `return !$variables.editMode;`) | `visible` (does not exist) |
| Form-group binding | `field` plain value `$variables.<name>` | a `model` property (does not exist) |
| Current item in a `repeater` (`repeater: true` + `field` on an array) | `$item.value` (`$item.parent.value` for the outer one) | `$template.value.item` |
| Current item in a component template (grid cell, carousel item, select option) | `$template.value.<rowData \| item \| option>` | `$item` |
| Element type names | the names `listAvailableTypeNames` and the designer use: `caep-horizontal-layout`, `caep-vertical-layout`, `caep-radiobutton` | UI Kit selectors `caep-h-layout`, `caep-v-layout`, `caep-radio-button` |

When unsure how a property is stored, set it and read it back with `readFormStructure`.

## Inputs inside a grid column template

In a column with `hasTemplate = true` there is no form group: bind an input two-way to the row with `field = "$template.rowData.<prop>"` (dotted paths work: `$template.rowData.address.city`). Writing mutates the object in the source array by reference. The field editor lists the grid's column fields under "Grid Data"; a property without a column is typed in code mode: `return "$template.rowData.internalField"`.

## Reactivity of property scripts

A property script (`text`, `disabled`, `mode`, `hidden`, ...) is re-evaluated only when a variable it reads DIRECTLY changes: `saveForm` computes that list into `dependsOn`. A script that only calls a function gets the function name in `dependsOn`, not the variable, and the element renders once and then looks frozen.

```javascript
return $functions.cellText(3);           // WRONG: dependsOn ['cellText'], never refreshed
return $variables.game.board[3] || ' ';  // RIGHT: dependsOn ['game', 'game.board']
```

- Event handlers change state through functions; display bindings are short expressions reading `$variables.<name>` themselves. Accept repetition over hiding the read in a function.
- Replace an object variable as a whole (`$variables.game = { ...state }`) instead of mutating a nested property.
- `dependsOn` and `triggers` are computed by `saveForm`, never passed to a tool. After saving, check with `listScripts` / `listFunctions` that every display binding depends on the variable it shows; if not, fix the script body.
- In preview, check that the element changes after the action that should change it: a screenshot of the initial state proves nothing about reactivity.

Sample: the `tris` form in `references/samples.md` (cells read `$variables.game`; `play` and `resetGame` only change it).
