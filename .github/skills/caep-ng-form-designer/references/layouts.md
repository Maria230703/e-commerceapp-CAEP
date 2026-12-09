# Layouts

Read when arranging elements with Vertical, Horizontal or Grid Layout, or when using Form,
Overlay Anchor, Ghost Item or Separator.

## Element names

The form element names differ from the UI Kit selectors. Never copy a selector from the UI Kit
source into the form.

| Component | Form Designer element | UI Kit selector (wrong in a form) |
|---|---|---|
| Vertical Layout | `caep-vertical-layout` | `caep-v-layout` |
| Horizontal Layout | `caep-horizontal-layout` | `caep-h-layout` |

## Sizing

Set `width: 100%` and `height: 100%` on every Vertical, Horizontal and Grid Layout so it fills
the available space.

## Zones of Vertical and Horizontal Layout

- A zone is drawn only when its flag is on: `showStart` and `showEnd` default to `false`,
  `showCenter` to `true`. Turn on the flag of every zone you put children in: a child in a zone
  whose flag is off is saved but never shown, in design or at run time.
- Zone growth is `growValue` (not `grow`): one number per zone in the order start, center,
  end. The default `'0, 1, 0'` makes the center grow; `'1, 0, 0'` pushes the end zone to the
  right edge.
- Before saving, no zone is left empty: switch off the flag of a zone with nothing in it, and
  delete spacers and placeholders.

```
Horizontal Layout (growValue: '0, 1, 0', spacing: 2, showStart: true, showEnd: true)
  start  -> Text (title)
  center -> (empty)
  end    -> Button (action 1), Button (action 2)
```

## Grid Layout

Grid Layout contains Row elements; a Row contains Column elements with `size` on a 12-column
scale. Row, Column and the three layouts are selectable (see `references/components.md`).
A Column also takes a size per breakpoint (`sizeXs`, `sizeSm`, `sizeMd`, …; the full list from
`listElementProperties`): give every Column the sizes its archetype asks for, so pairs of fields
and KPI tiles collapse on narrow screens. `spacing` 3 between blocks, 2 inside a group.

```
Grid Layout (spacing: 2)
  Row
    Column (size: 6) -> Field -> Text Input
    Column (size: 6) -> Field -> Text Input
  Row
    Column (size: 12) -> Button (submit)
```

## Form-Designer-only elements

- **Form** (`caep-form-group`): binds its controls to one data object; fields inside inherit
  its scope. Binding rules are in the core rules and `references/types-variables.md`. Never use
  it as a visual container: structure comes from layouts.
- **Overlay Anchor**: overlays one element on another (a Badge on an Icon). Slots: `content`
  and `overlay`.
- **Ghost Item**: loading skeleton placeholder; place several inside a layout.
- **Separator**: divider between sections, same as the UI Kit `caep-separator`.
