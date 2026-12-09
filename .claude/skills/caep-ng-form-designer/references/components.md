# Basic components and implicit defaults

Read when adding or configuring Badge, Button, Chip, HTML Viewer, Icon, Image, Preformatted
Text, Progress Bar, Spinner, Tag, Text or Title, or when a component shows text the form does
not define.

## Choosing

- **Tag** for a fixed status or category; **Chip** for a removable item (it has a `removed`
  event).
- **Preformatted Text** is Form-Designer-only: it keeps spaces, line breaks and indentation.
  Use it for code, logs and technical output; HTML Viewer for rich HTML; Text for plain text.
- **Progress Bar** for linear percentage; **Spinner** for an indeterminate wait.
- One primary Button per context.

## Clickable elements: `selectable` + `clicked`

Only **Button** is clickable by default. Badge, Chip, HTML Viewer, Icon, Image, Tag, Text and
Title emit `clicked` **only when `selectable` is `true`** (default `false`). With the default, a
script bound to `clicked` never runs and nothing reports it: not the save, not the console.
Whenever you bind `clicked` on one of them, set `selectable: true` in the same change. This
includes icons used as row actions in a grid column template.

The same rule holds for Card, Banner, Carousel, Counter, Row, Column, the Vertical, Horizontal
and Grid layouts, and Code Editor.

- `selectionFeedback` (default `true`) draws the hover/focus highlight; set it `false` on an
  element that must not look interactive (a Text acting as a link).
- `clicked` also fires from the keyboard (Enter, Space): `$event` is a `MouseEvent` or a
  `KeyboardEvent`, so never read mouse coordinates from it.
- A `disabled` element never emits `clicked`.
- Chip `removed` does not need `selectable`; only `clicked` on the chip body does.
- Progress Bar exposes `selectable` but never emits `clicked`: wrap it in a selectable layout or
  Card instead. Spinner and Preformatted Text have no `selectable`/`clicked`.
- A Button inside a selectable Card triggers both its own `clicked` and the Card's: keep the
  action on one of them only.

## Common compositions

- Action toolbar: Horizontal Layout (`growValue: '1, 0, 0'`, `showStart: true`,
  `showEnd: true`) with Cancel in `start` and the primary Save in `end`.
- Badge on an icon: Overlay Anchor with the Icon in `content` and the Badge in `overlay`.

## Implicit default values

Some components display built-in text when a property is missing, undefined, never edited or
not serialized. Known cases:

| Component | Property | Shown when absent |
|---|---|---|
| Card | title | `Default Title` |
| Card | subtitle | `Default Subtitle` |

The same happens with default labels, button texts, headers, empty-state messages and template
content. A property absent from the element does **not** mean the rendered value is empty.

Whenever you add one of these components:

1. Find every property that can show a default: read the element's properties with the
   discovery tools (see the core rules) and look at the preview.
2. Set every default you do not want explicitly to an empty value with `setProperty`.
3. Never clear a default by removing the property: removal brings the default back.
4. Then set only the values the user asked for, and check the result in preview.
