# Porting a UI-Kit page to a form

Read when asked to port, convert or rebuild an Angular page written with `@caep/ng-ui-kit`
(HTML template, TypeScript component, SCSS) as a form in the designer.

The conversion is lossy: rebuild with designer primitives and **report** everything that has
no equivalent, never drop it silently. Companion files:

- `references/uikit-port-mapping.md`: selectors, zones, defaults, `caep-form-control` expansion,
  validators, control flow.
- `references/uikit-port-logic.md`: model class, signals, methods, services, navigation,
  lifecycle, i18n.

The page sources are read with Read/Grep/Glob. The form is changed only through the designer
tools: never read or edit the form JSON under `client/forms/**`. UI-Kit component facts: the
caep-ng-ui-kit* skills.

## 1. Read the whole source first

| File | Extract |
|---|---|
| `*.html` | element tree, projection attributes (zones), static values, bindings, control flow, event handlers, i18n keys |
| `*.ts` | signals and fields, `computed`, methods, injected services, `@Input`/`@Output`, lifecycle hooks |
| the **model class** the page binds | its properties (the type), `@Aspect` (input kind, label, hint) and `@Validation` (validators) |
| `*.scss` | what each class actually declares |
| imported modules | non UI-Kit components (each one is an open point) |

The model class is a separate file and is mandatory reading: follow the import of the signal's
type or of the `[model]` of `caep-form-control`. A page composed of child components: list them
and ask the user whether each becomes a sub-tree of this form or a separate form; never inline a
component you have not read.

## 2. Write the conversion map before building

Two halves, context first, because the tree binds to it:

```
context
  UserRegistration (type)  <- model class, nested objects inlined
  user          object ref UserRegistration   <- THE model, one variable
  countries     array  ref CountryOption      <- select options
  isSubmitting  boolean                       <- page state
  id            parameter                     <- @Input / route param
  onSubmit()    async void                    <- component method
  resetForm()   void                          <- component method
tree
<div class="registration">       -> caep-vertical-layout (width/height 100%)
  <h1>{{ 'reg.title' | i18n }}   -> caep-title, i18n key kept
  <form [formGroup]="form">      -> caep-form-group (field $variables.user)
    <caep-h-layout [spacing]="2"> -> caep-horizontal-layout (spacing 2, wrap true)
      <caep-form-control field="firstName"> -> caep-field > caep-text-input (field firstName)
                                    + setValidators required, min-length 2
  (ngSubmit)="onSubmit()"        -> submit button inside the group -> $functions.onSubmit()
```

Check the map against the three classic defects (section 6) before building. When the page
contains anything from the "no equivalent" list of `references/uikit-port-mapping.md`, show the
map and its open points to the user before creating elements; otherwise proceed and report.

## 3. Build: context, then tree

1. Context first: `createType` for the model, `createVariable` for the model object and the page
   state, `createParameter` for values received from outside, `createFunction` for every
   component method (an empty body is fine now). A tree built before its context ends up bound
   to loose variables.
2. `readFormStructure`: the root `caep-page` already exists; never create it.
3. Descend depth-first, one `createElement` per node, strictly sequential: capture the element
   name each call returns and pass it as the parent of the children. Never invent instance
   names (`readElementNameList` lists element **types**, not instances).
4. Pass the known static values in the `createElement` call itself, including on a layout or
   banner the `show*` flag of every zone its children will use. Keep `setProperty` for
   corrections.
5. Keep a source-node -> element-name table: properties, scripts, events and i18n address
   elements by name.

## 4. Appearance

Translate each declaration in this order, stopping at the first that works:

1. A native property: `spacing`, `padding`, `margin`, `width`, `height`, `backgroundColor`,
   `borderColor`, `borderRadius`, `growValue`, alignment, `characterSize`, `characterWeight`,
   `textStyle`. `[style]="{flex:'1'}"` is `growValue` on the parent layout or `width` on the
   element, never CSS.
2. `setCustomCss` on the single element, for declarations with no property behind them.
3. `setCssClass` plus a host stylesheet, only for rules that belong to the application theme.
   `createStyleSheet` registers external font/icon stylesheets, not the page SCSS.

Nested selectors, `:host`, media queries and `::ng-deep` do not survive: open points. A literal
color, border, radius or shadow of the source is not carried over: the Cupertino theme gives
them; list each one dropped in the report.

## 5. Verify

1. `readFormStructure` against the map: every node present, right parent, right zone, and every
   zone holding children listed in its parent's `zones` (a missing zone is a `show*` flag off).
2. `readPageContext`, `listScripts` and `listValidators` against section 6. A failing check is
   fixed now, never reported as an open point.
3. `saveForm`; a script that fails to compile is fixed and the save retried, never skipped.
4. `listScripts` again: every property script's `dependsOn` holds a variable, a parameter or a
   `formGroup.*` / `template.*` path, never only a function name.
5. In preview: repeaters render, conditions hide and show, events fire, typing updates what is
   bound to it, empty required fields show their messages. Compare with the running original
   when it is available.

## 6. Final checklist: the three classic defects

- **Exploded model.** The model is ONE `createType` plus ONE `object` variable with `ref`, not
  one primitive variable per field. Test for a leftover: would this value be sent to the server
  as part of the payload? Then it belongs to the type. Inputs inside the group bind a relative
  `field` (`firstName`), never `$variables.firstName`.
- **Pasted method bodies.** Every component method is a context function with the same name,
  even when called from one place; every event script is one line that calls it
  (`return $functions.onSubmit();`). `functions` is empty while the component had methods, or
  two scripts share a body: defect.
- **A data-collection page without a form-group.** `<form>`, `[formGroup]`, `ReactiveFormsModule`,
  `FormFactoryService.getGroup(...)`, any `caep-form-control`, or a model bound to several inputs
  means a `caep-form-group` bound to `$variables.<model>`, a `caep-field` around every input
  (the consent checkbox too), validation in `setValidators`, and the submit button **inside** the
  group with `disabled` = `return !$formGroup.valid || $variables.isSubmitting;`. Never a
  hand-written validity expression over the fields.

## 7. Conversion report

Close every port with:

- **Converted**: node count and main components used.
- **Context**: types, variables (which one is the model, which are page state), parameters,
  functions with the component method each came from.
- **Rebuilt differently**: where the structure diverges and why (`caep-form-control` expanded,
  `<table>` turned into `caep-grid`).
- **Not converted**: shell, routing, injected services the host does not expose, non UI-Kit
  components, CSS with no counterpart, lifecycle hooks, subscriptions, animations; one line
  each, with the source location.
- **To verify by a human**: anything guessed from an incomplete source.
