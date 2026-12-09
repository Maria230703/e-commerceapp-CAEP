# Sample: form array with nested lists

Read when a form edits a list of records, each with a nested list, with filter and paging.

## What it shows

- A `caep-form-group` bound to an **array** (`$variables.people`) repeats its content per item;
  inputs inside bind relative names (`name`, `title`, `age`).
- The nested list is a second `caep-form-group` with a relative `field` (`contacts`).
- Rows are added and removed by reassigning arrays; `$item.value`, `$item.index` and
  `$item.parent` address the current item and its parent.
- Paging and filtering keep three arrays: `all` (source), `filtered`, `people` (current page).
- A custom type `Worker` types the items (`as Worker` in function bodies).

## Variables

| Name | Type | Initial value |
|---|---|---|
| `all`, `filtered`, `people` | array | `null` |
| `filter` | string | empty |
| `page` | number | `1` |
| `list` | array | 20 seed workers: `{ id, name, age, gender, title, contacts: [{ contact: 'email', value }] }` |
| `contactTypes` | array | `["email","phone","other"]` |

## Functions

**`pageChanged(pagingInfo)`** void

```ts
$variables.people = $variables.filtered.slice(pagingInfo.first, pagingInfo.first + pagingInfo.rows);
```

**`filter()`** void

```ts
$variables.filtered = $variables.all.filter(p => p.name.includes($variables.filter));
$functions.pageChanged({ first: 0, rows: 5 });
```

**`newWorker()`** returns `Worker`

```ts
return { name: 'New Worker', age: 0, title: 'Unknown', gender: 'female', contacts: [] } as Worker;
```

**`generateExtendedList()`** returns array: clones `list` 1000 times with a new `id`, a numbered
`name` and copied `contacts` (`base.contacts.map(c => ({ ...c }))`, so no item shares a list).

## Tree

- `caep-page` (init: builds the 1000 items with `generateExtendedList()`, assigns `all`, runs `filter()`)
  - `caep-vertical-layout`
    - `caep-horizontal-layout`
      - `caep-button` (text: `Add New Person`, icon: `plus`, fillMode: `outlined`;
        clicked: adds `$functions.newWorker()` to `all` by reassignment, then `filter()`)
      - `caep-text-input` (field: `$variables.filter`, placeholder: `Filter`)
      - `caep-text` (text: ``return `${$variables.filtered.length} people found` ``)
      - `caep-paginator` (stepChanged: `$variables.page = $event.page;` then `pageChanged`)
    - `caep-form-group` (field: `$variables.people`)
      - `caep-section` (icon: `user`)
        - `caep-icon` (selectable; clicked: removes `$item.value` from `all` by id, then `filter()`)
        - `caep-grid-layout` > `caep-row`
          - `caep-column` > `caep-field` (label: `Name`) > `caep-text-input` (field: `name`; one validator)
          - two more columns, same pattern: `title` (text input), `age` (number input)
        - `caep-row`
          - `caep-column` > `caep-image`
            (url: ``return `https://randomuser.me/api/portraits/${$item.value.gender === 'male' ? 'men' : 'women'}/${$item.value.id % 100}.jpg` ``)
          - `caep-column` > `caep-section` (icon: `phone`)
            - `caep-grid-layout`
              - `caep-form-group` (field: `contacts`)
                - `caep-row`
                  - `caep-column` > `caep-tag` (contact type)
                  - `caep-column` > `caep-field` (label: `Contact`) > `caep-text-input` (field: `value`; two validators)
                  - `caep-column` > `caep-icon` (selectable; clicked:
                    `$item.parent.value.contacts = $item.parent.value.contacts.filter((_, i) => i !== $item.index);`)
            - `caep-button` (text: `Add New Contact`, icon: `plus`;
              clicked: `$item.value.contacts = [...$item.value.contacts, {}];`)
