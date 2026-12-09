# Carousel

Read when creating or fixing a `caep-carousel`.

## How it works

`caep-carousel` loops over the array in its `value` property. Each child element (usually a
`caep-image`) reads the current slide as `$template.value.item`. **Bind the image `url` with a
property script**: a static URL shows the same image on every slide.

```
caep-vertical-layout (width: 100%)
  caep-carousel (numVisible: 1, numScroll: 1, circular: true, width: 100%,
                 value: [{ "src": "...", "title": "Slide 1", "alt": "Slide 1" }, ...])
    caep-image (width: 100%, height: 300px)
      url property script:  return $template.value.item.src;
```

Give slide objects consistent field names (`src`, `title`, `description`, `alt`) and read them
as `$template.value.item.<field>`, e.g. a Text with `return $template.value.item.title;`.

After the save, `listScripts` must show the dependencies `template.value`,
`template.value.item` and `template.value.item.src` on the url script. They are computed, never
set by hand; if they are missing, the script does not read the slide item: fix its body.

## Properties

| Property | Default | Notes |
|---|---|---|
| `value` | `[]` | array of slide objects; empty -> no items |
| `numVisible` | `1` | items shown at once; `1` for a hero carousel |
| `numScroll` | `1` | items per navigation step |
| `circular` | `false` | loop after the last item |
| `autoplayInterval` | `0` | ms; `0` disables autoplay |
| `showIndicators` | `true` | dot indicators |
| `showNavigators` | `true` | previous/next arrows |
| `orientation` | `'horizontal'` | or `'vertical'` |
| `verticalViewPortHeight` | none | required when vertical, e.g. `'380px'` |
| `page` | `0` | current page index |
| `responsiveOptions` | none | `[{ breakpoint, numVisible, numScroll }]` |
| `contentClass` | none | viewport class; `"flex items-center"` for vertical |

Responsive gallery example:

```json
[{ "breakpoint": "1024px", "numVisible": 3, "numScroll": 1 },
 { "breakpoint": "768px",  "numVisible": 2, "numScroll": 1 },
 { "breakpoint": "560px",  "numVisible": 1, "numScroll": 1 }]
```

A vertical carousel that clips its content needs `verticalViewPortHeight` and
`contentClass: "flex items-center"`.

## Custom indicators

A static `page` is ignored after initialization; sync it both ways:

1. `showIndicators: false`.
2. A `number` variable `carouselPage`, initial value `0`.
3. `page` property script: `return $variables.carouselPage;`
4. `pageChanged` event script: `$variables.carouselPage = $event;`
5. Draw your own dots (buttons or selectable icons) bound to `$variables.carouselPage`.

## Done when

The carousel has a non-empty `value`, a child content element, a `url` bound by script with the
three dependencies, the form is saved, and in preview changing slide changes the image.
