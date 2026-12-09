# Stepper: sequential multi-step flow

Read when a form guides the user through ordered steps (onboarding, checkout, booking, wizard). When the sections are independent and order does not matter, use tabs instead.

## Structural rule

All step content is made of CHILDREN of the `caep-stepper`, each top-level one created with the stepper as parent and the zone equal to its step `id`. The stepper shows one zone at a time from its `value`. Never build step containers outside the stepper and toggle them with `hidden` scripts: the stepper renders empty and its header never matches the content. A form built that way is rebuilt: delete the misplaced containers and recreate them inside the stepper, never patch with scripts.

## Contract

1. **State:** one number variable `activeStep`, initial value `1`. The stepper is 1-based: `0` renders no zone. `activeStep` is the only source of truth for both the header and the content.
2. **Steps:** `stepperConfiguration` has one entry per step, each with `id` AND `name` (they are the zone keys; without them content lands in the wrong slot or nowhere):
   ```json
   [ { "id": "step-1", "name": "step-1", "title": "Personal data", "icon": "user", "mode": null, "hidden": false, "disabled": false },
     { "id": "step-2", "name": "step-2", "title": "Address", "icon": "map-pin", "mode": null, "hidden": false, "disabled": false },
     { "id": "step-3", "name": "step-3", "title": "Review", "icon": "check", "mode": null, "hidden": false, "disabled": false } ]
   ```
   Set `width` `100%` on the stepper.
3. **Value:** bind the stepper `value` with `setPropertyScript`, never a static number: `return $variables.activeStep || 1;`.
4. **Content:** every top-level element of a step (typically a `caep-card`) is created with the stepper as parent and zone `step-N`; its own descendants need no zone. No `hidden` script on step containers.
5. **Navigation:** Back/Next buttons live inside each step's content, in a `caep-horizontal-layout` at its bottom, and change only `$variables.activeStep` through functions.
   - Back: `if ($variables.activeStep > 1) $variables.activeStep--;`; `hidden` script `return $variables.activeStep <= 1;`.
   - Next: validates the current step, then advances; on the last step it runs the final action instead, and its `text` script names that outcome as verb + object, e.g. `return $variables.activeStep === 3 ? 'Create account' : 'Next';`. Never `Submit`, `OK` or `Confirm`: the label says what happens.
6. **Validation gate:** never advance over invalid data. Give each step's `caep-form-group` an `id`; the Next function does `const g = $getComponent('<group id>'); g.highlightsErrors(); if (!g.valid) { /* warn toast */ return; }` and then increments `activeStep`. Validators come from `setValidators` (at least `required` on mandatory inputs); the blocked advance shows a `warn` toast with a user-friendly text, in the application's toast (`references/messaging.md`).

## Reference structure

```text
caep-page
  caep-stepper  stepperConfiguration [...], value: script return $variables.activeStep || 1
    [zone step-1] caep-card
                    caep-form-group  id step-1-group, field $variables.<step model>
                      caep-field "First name" > caep-text-input field firstName
                      caep-field "Email"      > caep-text-input field email
                    caep-horizontal-layout > caep-button Back (hidden on step 1), caep-button Next
    [zone step-2] caep-card > caep-form-group (address fields) + navigation
    [zone step-3] caep-card > caep-title "Review", caep-text (summary script)
                    caep-horizontal-layout > caep-button Back, caep-button "Create account" (mode primary)
```

Defaults when the request is vague: 3 steps with clear labels, `required` on every mandatory input, the last step a review/confirmation step.

## Check before `saveForm`

With `readFormStructure`:

- the stepper has one child per step, each with zone `step-N` matching a `stepperConfiguration` `id`;
- no step container is a sibling of the stepper; no step container has a `hidden` script;
- `activeStep` starts at `1`; the stepper `value` is a script reading `$variables.activeStep`.

## Preview check

At step 1 header and content agree; Next and Back show exactly one zone, the right one; Next with empty required fields shows the toast and does not advance; the last step's primary button names the outcome and runs the final action.
