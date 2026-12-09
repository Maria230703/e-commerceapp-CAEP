# Template: entity details

Read when building a single-record page that loads one entity by id, shows its fields and optionally edits them inline. This file says how the `entity-details` template provides its regions, actions and states. For lists use `references/template-quick-search.md`; inline Edit/Cancel/Save is in `references/template-entity-details-edit.md`.

## The template is material, not a contract

The template `entity-details` is instantiated by the HOST page, not by a tool: the hosting `caep-page` receives `templateId="entity-details"` and a NEW `formId` (a form saved with an existing id overwrites it) and creates the form when no form has that id (templates folder: `CAEP_FORM_TEMPLATE_FOLDER`). `loadForm` only reopens an existing form; `importForm` takes form JSON, not a template id. Then name the form (e.g. `Product Details`) and describe it with `setFormMetadata`: its id stays the `formId`.

Right after instantiation, compare the tree with the entity schema (`getTypeSchema`) and turn it into the target structure below: keep and bind to a real field, move or transform, or delete. Every node is optional except what loads, binds and edits the entity.

- Never invent fields to fill the layout (`category`, `imageUrl`, `isActive`, `isFeatured`, `status` exist only if the schema says so).
- Delete orphans: components without a real field or action, with their labels, placeholders, bindings, events, scripts, and the variables and functions nobody references any more.
- Delete what the template brings and the archetype does not have: the `caep-banner`, the page `backgroundColor`, fixed text colors and sizes, the "Quick actions" section, placeholder switches. The Cupertino theme paints the page, the cards and the texts.
- Delete empty sections and layouts; rename, merge or create sections to match the domain. No demonstration data may remain.

**Minimal profile** for small entities or narrow scope: keep only load (and edit, if asked). No key figures: delete `kpi`, its scripts and counters. No inline edit: delete `editMode`, `isSubmitting`, the Edit/Cancel and Save buttons and every edit-mode `hidden`/`disabled` script.

## Target structure

```text
caep-page
  caep-form-group (height auto, field $variables.entity)
    caep-grid-layout (spacing 3) > caep-row
      caep-column (sizeXs 12, sizeSm 12, sizeMd 8): main > caep-vertical-layout (width 100%, spacing 3)
        caep-card (titleText '', subtitleText ''): summary
          caep-horizontal-layout (showStart, showEnd, growValue '0, 1, 0')
            [start]  caep-image (only with an image field)
            [center] key facts: muted label over value, status caep-tag, key figures
            [end]    actions: Edit (primary), one or two secondary (outlined); never Delete
        caep-section per group of fields ("General", "<domain>"), at most ~7 fields each
        [optional] caep-tabs: Overview, each related collection with its count, History
      caep-column (sizeXs 12, sizeSm 12, sizeMd 4): side > caep-vertical-layout (width 100%)
        caep-section "Details": system information
        Delete: caep-button, flat, danger, with a confirmation (`references/messaging.md`)
```

The page header (title = the record's name, subtitle = code and last change) belongs to the shell, not to the form: no banner, no second title. When the header cannot show the record's name, the summary card shows it.

## Back to the list

The way back is a button of the form, first in the page, shown in every state (loaded, loading,
not found, load error), whose `clicked` event navigates to the list state the transition leads
to: `$navigation.navigate({ state: '<list state>' });`. Never rely on a `back` item of the host
toolbar nor on `$commands.invoke('back')` / `$navigation.return()`: the shell may not draw the
state's toolbar, and `return` does nothing on a page opened by its URL. Check it with
`verifyPreview` `click`: the navigation to the list state must be recorded.

## Context contract

| Item | Kind | Type | Notes |
|---|---|---|---|
| `id` | parameter | `string` | id of the entity, from the list page route; read as `$parameters.id` |
| `entity` | variable | `object`, `ref` the exact entity type | initial `{}`; every field binds to it |
| `editMode` | variable | `boolean` | initial `false` (view mode); `true` only for creation flows |
| `isSubmitting` | variable | `boolean` | initial `false`; true while Save runs |
| `kpi` | variable (optional) | `object`, `ref` `any` | key figures loaded once at init |

The `ref` of `entity` is the exact type of THIS entity, found and checked as in `references/dto-binding.md`; never the template's placeholder or another entity's type.

`getEntity()` (async, `void`) is required when the form has Edit/Cancel or any reload; a read-only page may load directly in `init`:

```javascript
const response = await $datasource.getById($parameters.id);
$variables.entity = response.entity;   // the key the datasource really returns: response.product, response.customer
```

## Page `init`

```javascript
const response = await $datasource.getById($parameters.id);   // or: await $functions.getEntity();
$variables.entity = response.entity;
// [KPI] const kpi = await $delegates.graphQL.<queryName>.<operationName>('<kpi1>', '<kpi2>').toPromise();
//       $variables.kpi = { kpi1: kpi.data.kpi1, kpi2: kpi.data.kpi2 };
```

Before the KPI part: `listScriptContextSymbols` gives the exact name of the host's delegates symbol and `getScriptContextSymbolShape` its real members. Not listed: omit it and tell the user which delegate the host must register. Delegate calls belong in `init`, not in property scripts; key figures load once, and Save reloads them only when they must be fresh.

## Fields

- **Inline edit**: inside the bound form group, per relevant field, a `caep-field` with its label holding the matching input (`caep-text-input`, `caep-number-input`, ...) whose `field` is the plain property name, with the `disabled` script `return !$variables.editMode;`. One set of inputs serves view and edit.
- **Read-only page**: values as `caep-text` under a muted label, not disabled inputs.
- **Status** (text or enum): a `caep-tag` in the summary, `text` script `return $variables.entity.status;`, its severity from the application's one status vocabulary.
- **Boolean**: view mode, a `caep-tag` that says the state in words (`Active` / `Inactive`), never a colored dot alone, `hidden` script `return $variables.editMode;`. Edit mode: a `caep-field` with a `caep-switch` or `caep-checkbox` bound by `field`, `hidden` script `return !$variables.editMode;`. Never a disabled switch in view mode.
- **Image**: `caep-image` only with an image field, `url` script `return $variables.entity.imageUrl;`.
- **Missing values** read `—`. System information shows only metadata of the schema, nullable dates guarded:

```javascript
return $variables.entity.createdAt
  ? $services.dateTimeService.format($variables.entity.createdAt, 'dd/MM/yyyy') : '—';
```

Default format `'dd/MM/yyyy'`, adapted to the locale. No metadata: delete the section.

## Before `saveForm`

Walk the whole tree: every script reads only fields of the schema, every tag and input matches its field type, no empty section, no orphan from the template, no color, size or background value left from the template.
