# Rule engine in a form: `$rules`, flags, rule errors

Read when a form shows fields computed by rules, hides or locks fields by a rule flag, or shows validation errors a rule computes. For an entity with a collection of rows (grid rows, row and column totals in the grid footer) read `references/rule-engine-collections.md` too.

## Prerequisites (host side)

A form does not run rules by itself: whoever loads the entity attaches its rules. Before writing a script that uses `$rules`, `listScriptContextSymbols` must list it and `getScriptContextSymbolShape` show `attach`, `attachAsync`, `touch`; otherwise the script fails only at run time with `ReferenceError: $rules is not defined`, so tell the user what the host must provide:

```ts
providers: [
  provideRuleEngine({ exclusive: true }),
  { provide: RULE_SET_PROVIDER, useExisting: HttpRuleSetProvider },   // rule sets as static files
  provideLocalFormScriptContext({ symbols: [
    { kind: 'value', name: '$delegates', type: 'MyDelegates', resolve: () => inject(MyDelegates) },
    { kind: 'value', name: '$rules', type: 'RuleEngineService', resolve: () => inject(RuleEngineService) },
  ] }),
]
```

- `$rules` goes in the SAME `provideLocalFormScriptContext` call as the page's other symbols: two calls at one level do not add up, the last wins and one set of symbols is lost silently.
- The rule set of a model is `RuleDTO[]` in a static JSON file the app serves (e.g. `rules/Invoice.json`), read by a `RULE_SET_PROVIDER`: changing a rule needs no compilation. With a provider the form uses `attachAsync`; with sets given to `provideRuleEngine({ ruleSets })` it may use `attach`.
- The entity's schema is registered by the host (`providePageSchemas` / `provideLocalPageSchemas`) so that `listAvailableTypeNames` lists it; a collection's `items` schema is inline, never `$ref`.
- The entity is an instance of a host class (a `BaseEntity`, with `@observable` fields and `onPropertyChange`): a script cannot build one. The designer keeps such an instance as is and forwards its change events to the bound controls; any plain object is wrapped in a proxy and is invisible to the engine. The engine notifies nobody itself: the entity's own change event updates the view.

## Loading: attach, then assign

```javascript
// getEntity(personId: string), async; page event init calls it
const response = await $delegates.getPersonByIdAsync(personId);   // a NEW entity instance per call
await $rules.attachAsync(response.person);   // first: computed fields are right at the first render
$variables.person = response.person;
```

Variable `person`: type `object`, `ref` the entity. With `exclusive: true` the previous instance is released at each load. Inputs take the plain property name inside the group bound to `$variables.person`; computed fields are `readonly` (`disabled` for a checkbox).

## Flags: visibility and read-only

A flag is a boolean computed field: the rule writes it, a property script reads it. Bind with `setPropertyScript`, never a static value:

```javascript
// spouse-group: hidden
return !($variables.applicant?.showSpouse === true);
// each edited control: readonly (disabled for a checkbox)
return $variables.applicant?.locked === true;
```

The script's paths (`applicant`, `applicant.showSpouse`) match the forwarded change events, so it re-evaluates when the rule changes the flag. Put `hidden` on the `caep-field` (label + control), not only on the control. Flags can express what a policy cannot (`income > 75000`, `status === 'completed'`).

## Validation errors written by rules

A cross-field check (spouse tax code required when married) lives in the rule set, never in a form script or a `custom` validator (a validator runs only when its own control changes, so it would miss the rule).

1. **Model:** one calculated error field, `string | null`, named after what it invalidates (`spouseTaxCodeError`).
2. **Rule:** one assignment:
   ```json
   { "id": "spouse-tax-code-required",
     "expression": "[Applicant/spouseTaxCodeError] = [Applicant/maritalStatus] === 'married' && ![Applicant/spouseTaxCode] ? 'Tax code must be specified if marital status is married' : null" }
   ```
   The message may be an i18n link (`'$i18n:applicant.errors.spouseTaxCode'`).
3. **Form:** with `setValidators`, on each CONTROL the error invalidates (not on the `caep-field`):
   `{ "name": "ruleError", "message": "Invalid tax code", "params": { "field": "spouseTaxCodeError" } }`.
   `field` is relative to the control's model: the group's object, the row in a repeater, the row of the cell in a grid column template (same `field` on every row). Dotted paths and indexes work (`spouse.taxCodeError`, `lines[1].error`); `$variables.` paths do not, so an error on the PARENT entity cannot be pointed at from a row control.
4. **Message shown:** the rule's string. The validator `message` is used only when the field holds `true`. A `caep-field` `errorMessages` entry for the key wins over the rule's text.
5. **Several `ruleError` on one control** need distinct `params.key` (`"key": "landDays"`), or the second overwrites the first; one message shows at a time, in validator order.
6. **Untouched fields:** the rule often invalidates a field nobody touched, so its message stays hidden. On the save attempt, from a button INSIDE the group:
   ```javascript
   $formGroup.highlightsErrors();   // marks every control dirty: messages appear
   if (!$formGroup.valid) return;
   ```
   `$formGroup` exists only inside the group. From outside, give the group an `id` and use `const g = $getComponent('<id>'); g.highlightsErrors(); if (!g.valid) return;` (it also exposes `control`, a `FormGroup` or a `FormArray` of rows).

An error of the whole group that no control shows is not supported. Sample: `rule-engine-applicant-flags`.

## Saving

`saveForm` refuses a new form that still has the default name: set it with `setFormMetadata` first.
