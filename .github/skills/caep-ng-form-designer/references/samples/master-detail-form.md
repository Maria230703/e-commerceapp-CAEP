# Sample: master/detail form

Read when a page shows a list and edits the selected item next to it.

## What it shows

- The page `init` event loads the list with an async function.
- The master is a repeater (`field: $variables.people`) whose `clicked` selects the item
  through `$item.value`. A layout emits `clicked` only with `selectable: true`.
- The detail is a `caep-form-group` bound to `$variables.selected`; every input inside binds a
  relative `field`; images and computed values read `$variables.selected` in a property script.
- Dates are parsed with `$services.dateTimeService`.

## Variables

| Name | Type | Initial value |
|---|---|---|
| `people` | array | `[]` |
| `selected` | object | `{}` |

## Functions

**`loadPeople()`** async void

```ts
const response = await fetch('https://randomuser.me/api/?results=20');
const data = await response.json();
$variables.people = data.results.map((p, idx) => ({
  id: idx,
  name: `${p.name.first} ${p.name.last}`,
  email: p.email,
  phone: p.phone,
  city: p.location.city,
  fullPicture: p.picture.large,
  age: p.dob.age,
  dob: $services.dateTimeService.parse(p.dob.date)
}));
$variables.selected = $variables.people[0];
```

## Tree

- `caep-page` (init: `$functions.loadPeople();`)
  - `caep-grid-layout`
    - `caep-row`
      - `caep-column` (master)
        - `caep-vertical-layout`
          - `caep-horizontal-layout` (field: `$variables.people`, repeater, selectable;
            clicked: `$variables.selected = $item.value`)
            - `caep-icon`
            - `caep-text` (text: `return $item.value.name`)
      - `caep-column` (detail)
        - `caep-form-group` (field: `$variables.selected`)
          - `caep-grid-layout`
            - `caep-horizontal-layout`
              - `caep-image` (url: `return $variables.selected.fullPicture;`)
              - `caep-grid-layout`
                - `caep-row`
                  - `caep-column` > `caep-field` (label: `Name`) > `caep-text-input` (field: `name`)
                  - `caep-column` > `caep-field` > `caep-datetime-picker` (field: `dob`)
                  - `caep-column` > `caep-field` (label: `Age`) > `caep-number-input` (field: `age`)
                - `caep-row`
                  - `caep-column` > `caep-field` (label: `e-mail`) > `caep-text-input`
                    (field: `email`; two validators)
                - `caep-row`: two more columns, same pattern (`phone`, `city`)
