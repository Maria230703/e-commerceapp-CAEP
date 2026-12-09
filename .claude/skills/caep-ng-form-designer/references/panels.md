# Panels

Read when grouping content with Accordion, Banner, Card, Carousel, Popover, Section, Stepper,
Tabs or Widget. Panels give a group meaning; alignment comes from layouts
(`references/layouts.md`).

## Slots and structure

| Panel | Children |
|---|---|
| Accordion | Panel elements, each with its content |
| Banner | zones `start`, `center`, `end` |
| Card | `header`, `content`, `footer` |
| Carousel | item template, see `references/carousel.md` |
| Popover | `trigger` (e.g. a Button) and `content` |
| Section | `header`, `content`, `footer`; collapsible |
| Stepper | Step elements; sequential flows: `references/stepper.md` |
| Tabs | Tab elements, one per independent area |

## Banner

A Banner zone is drawn only when its flag is on, and all three flags, `showCenter` included,
default to `false`: set `showStart` / `showCenter` / `showEnd` for every zone you fill.

```
Banner (showStart: true, showCenter: true, showEnd: true)
  start  -> Icon
  center -> Title + Text
  end    -> Button
```

## Card

- A new Card shows built-in title and subtitle texts: clear them as
  `references/components.md` (implicit defaults) says.
- A clickable Card needs `selectable: true` (see `references/components.md`), then bind its
  `clicked`, e.g. `$functions.openDetail();`.

```
Card
  header  -> Horizontal Layout -> Icon + Title
  content -> Form / Grid / Chart
  footer  -> Horizontal Layout -> Button (Cancel) + Button (Save)
```

## Widget (Form-Designer-only)

Embeds another existing form or page in the current one. Use it only to reuse an independent
module, never for content you can build inline.
