# The cycle of a form-designer state

A form-designer state is not written as code: its form is built in the live designer. The work
cycle's RED and Green steps do not apply to its form. A form that does not exist yet proves nothing
by failing, and its feedback loop is the designer's preview, not a test runner. Its cycle is the one
below, driven by you, the main session. The server code the page calls follows the normal work
cycle.

## 1. Requirement and model

- Requirements, model (`page` on the state node) and codegen: CAIP Composer. A service the page
  calls must be reachable from the scenario's delegates and the page from the side menu: missing
  ones go back to Composer.
- Every requirement of the page states what the user sees with concrete examples: the texts,
  values and rows, the empty and not-found cases. They are what step 4 checks. A requirement with
  no example cannot be checked: ask Composer for one, never invent it.
- `caipGherkinStartWork` on every requirement the state implements.
- `caipC4ModelerOpenFormDesigner` on the state (`routeParams` for a detail state).

## 2. The UI contract

Write it once, from the requirements, for the caep-ng-form-designer agent. It says WHAT the page needs; HOW
the designer gets it (delegate path, builder syntax, filter operators) is the agent's to find in
the designer, unless you saw it work on the running application. A guess read from the server
code is not a fact: leave it out.

- **look**: the mockup's path, when there is one; the agent reads it. Never describe the mockup in
  prose: a description repeats the image and can contradict it;
- **elements**: the `properties.name` of every element a requirement step names (unique in the
  form), with its type and what it shows or does;
- **data**: the variables and parameters (name, type), the backend query or operation by name
  with the fields read, paging and the order the requirements ask for;
- **texts**: the i18n keys and their values in each locale;
- **navigation**: where each action leads, and the way back (on a detail page, a form button to
  the list state: caep-ng-form-designer skill, template-entity-details);
- **requirements**: each id with one example per behaviour; the full example tables are for the
  browser check of step 4. Every id is cited in the form: in the function that implements it,
  or, for one with no logic of its own (a title, a column), in the form's `init` function.

## 3. Build

A new caep-ng-form-designer agent for each state, never one resumed for the next state. Several states
are built one after the other: open the next state in the designer, then start its agent. The
brief: the state, its route, that `page` is set and the designer is open, the contract, and what
the previous agents of this change found working (the delegate path and call, the filter
operators, the navigation call, the designer's limits). Never ask it to read another form's JSON
or the generated client code: what it needs is in the brief. The agent verifies each change in the
designer's preview as it builds: that is the inner loop.

## 4. The browser check

The requirements are proved on the running application, against the real backend, with the
caip-browser-check skill, as for a hand-built page. No file is written: the requirements are the
specification.

1. Start the application, with `rebuild` only when server code changed after it last started
   (as the caip-browser-check skill says).
2. Walk the state from the side menu to the end of the main path, and check every example of
   every requirement exactly: the texts, values and rows it states.
3. A failed check is one of three, decided from what the page showed:
   - **page defect**: all of a state's defects go, in one brief, to a new caep-ng-form-designer agent on
     that state, with the designer opened again on it (the reopening gives it its own screenshot
     budget): the contract, then each defect (element name, what it shows, what the requirement
     expects);
   - **server or generated code**: fixed through the work cycle;
   - **check mistake** (an element not reached, a text that matches elsewhere too): check again,
     never with a different expectation. An expectation changes only when its requirement changes.
4. Check again the requirements still red. Repeat until green, or until the same failure comes
   back with nothing new: then stop and report it.

A later change to a form is checked the same way: for each form JSON the change set touched under
`client/forms/`, read the requirements of its state with `caipGherkinFindForC4Node` and check them
again.

## 5. Stamp

With `caipGherkinReportOutcome` on each requirement started:

| Outcome | When |
|---|---|
| `done`, `observed: yes` | every example of the requirement was seen in the last browser check |
| `failed` | a check of it failed: `reason`, what was checked and what the page showed |
| `blocked` | the running application cannot show it (a backend error, a role no test user has, data the seed does not hold): `reason`, what is missing |

## 6. Report

What the page does now; each requirement with the result of its last browser check; the defects
still open and why; the requirements the running application cannot show.
