# Binding a host DTO to a form variable

Read when a detail or edit form must load an entity whose DTO the host registered. Custom types and variable kinds are in `references/types-variables.md`.

## Flow

1. **Find the DTO.** `listAvailableTypeNames` lists the DTOs the host registered for the form. When the DTO is there, never `createType` a local copy of it.
2. **Read its shape.** `getTypeSchema` on that name is the source of truth for the fields, their types and the booleans: plan inputs, layout and validators from it, never from guesses.
3. **The entity variable.** One variable `entity`, type `object`, `ref` the EXACT DTO name (case-sensitive: `Product`, not `product`), initial value `{}`. If an entity variable already exists, give it the `ref` with `updateVariable` instead of creating a second one. A variable without `ref` is untyped.
4. **The record id.** The id that the list or search page passes on the route is a parameter `id` (`string`), read as `$parameters.id`.
5. **The loader.** An async function `getEntity` (return `void`):
   ```javascript
   const response = await $datasource.getById($parameters.id);
   $variables.entity = response.product;   // the key the datasource really returns
   ```
   The response key is entity-specific (`response.product`, `response.customer`): read the `$datasource` contract with `getScriptContextSymbolShape` before choosing it, and use the same key on every loading path.
6. **Bind the group.** On the `caep-form-group`, `field` = `$variables.entity` as a plain value with `setProperty` (`field` does not take a script). Without it the inputs are not connected to the entity and Save sends nothing that was edited.
7. **Bind the inputs.** Each input inside the group has the plain DTO property name as `field` (`name`, never `$variables.entity.name` and never `entity.name`).
8. **Edit mode** (when the form edits): `disabled` script `return !$variables.editMode;` on every editable input.
9. **Load at start.** The page event is `init` (not `onInit`). The tools accept any event name without checking: a wrong name binds silently, never runs, and the form opens empty. Read the real names with `readElementEvents` on the `caep-page` (`init`, `parametersChanged`, `complete`, `destroy`). Bind `init` to `await $functions.getEntity();`.
10. **Reload.** Cancel or Reset call the same `getEntity()`: one loading path, never a second copy of the datasource call.

## Result for a `Product`

```text
Product DTO > variable entity (object, ref Product) > caep-form-group field $variables.entity
  > caep-field > input field "code" | "name" | "description" | "price" | "isActive" ...
caep-page init: await $functions.getEntity();
```

## Mistakes

| Mistake | Fix |
|---|---|
| Local type mirroring a host DTO | `ref` the DTO |
| Variable without `ref`, or `ref` with the wrong case | exact name from `listAvailableTypeNames` |
| Typed variable but no group `field` | set `field` = `$variables.entity` on the group |
| Input `field` = `$variables.entity.name` | `name` |
| `response.entity` when the datasource returns `{ product }` | `response.product` |
| `init` and `getEntity` read different keys | load only through `getEntity` |
