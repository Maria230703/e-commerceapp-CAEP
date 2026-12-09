# Sample: embedded weather widget and its host

Read when one form embeds another through `caep-widget`, or a form must react to the values it
receives as parameters.

## What it shows

- **Host side**: a `caep-widget` element named after the embedded form (`meteo-widget`) with
  `field: $variables.locations`, shown or hidden by a script; the host owns the inputs
  (locations, unit, language) as its own variables. How each value reaches a widget parameter
  is configured on the `caep-widget` element: read its properties before wiring it.
- **Widget side**: the values come in as parameters (`$parameters.location`,
  `$parameters['unit']`); the page's `parametersChanged` event re-runs the load
  (`$functions.initLocation();`), so the widget follows every change in the host.
- Without a location parameter it falls back to browser geolocation.
- Loading skeleton with `caep-ghost-item`, real content behind the opposite `hidden` condition.

## Host form (meteo-dashboard)

Variables: `locations` array `["Bari","Lecce"]`, `search` string, `settings` boolean `false`,
`unit` string `"celsius"`, `lang` string `"it"`.

- `caep-page`
  - `caep-vertical-layout`
    - `caep-horizontal-layout`: `caep-icon`, `caep-title` (text: `Weather Dashboard`),
      `caep-icon` (selectable; clicked: toggles `$variables.settings`)
    - `caep-horizontal-layout` (hidden: script on `$variables.settings`)
      - `caep-field` (label: `Locations`) > `caep-text-input` (field: `$variables.search`)
      - `caep-radiobutton` (value `celsius`, label `° Celsius`, field `$variables.unit`),
        one more for `fahrenheit`; same pair for `lang`
      - `caep-button` (text: `Ok`; clicked: splits `search` into `locations`)
    - `caep-horizontal-layout`
      - **meteo-widget** `caep-widget` (field: `$variables.locations`; hidden: script)

## Widget variables

| Name | Type | Initial value |
|---|---|---|
| `latitude`, `longitude`, `temperature`, `humidity`, `weatherCode` | number | `null` |
| `displayName`, `city`, `country` | string | `null` |

## Widget functions

**`initLocation()`** async

```ts
const pLocation = $parameters.location;
if (pLocation) {
  const locs = await $functions.loadLocations(pLocation);
  if (locs.length > 0) {
    const v = locs[0].value;
    $variables.displayName = v.location;
    $variables.city = v.city;
    $variables.country = v.country;
    $variables.latitude = v.lat;
    $variables.longitude = v.lon;
    $functions.getWeather();
  }
} else {
  $functions.loadWeather();
}
```

**`getWeather()`** async: reads `$parameters['unit'] || 'celsius'`, fetches the current
temperature, humidity and weather code for `latitude`/`longitude` and assigns them.

**`loadLocations(query)`** async, returns array: geocodes `query` into
`[{ label, value: { location, lat, lon, city, country } }]`, or one `Not Found` entry.

**`loadWeather()`** async: browser geolocation, reverse geocoding into `displayName`, `city`,
`country`, then `getWeather()`; errors as `showToast({ mode: 'error' })`.

**`getWeatherIcon(code)`** string: WMO code to emoji.

## Widget tree

- `caep-page` (parametersChanged: `$functions.initLocation();`)
  - `caep-grid-layout`
    - `caep-vertical-layout`
      - `caep-text` (text: city and country, or `displayName`; hidden: `return !$variables.displayName;`)
      - `caep-ghost-item` (hidden: `return $variables.displayName;`)
      - `caep-vertical-layout` (hidden: `return !$variables.displayName;`)
        - `caep-text` (text: `return $functions.getWeatherIcon($variables.weatherCode);`)
        - `caep-horizontal-layout`
          - `caep-text` (text: ``return `🌡️ ${$variables.temperature ?? '--'} °${$parameters.unit === 'celsius' ? 'C' : 'F'}`;``)
          - `caep-text` (text: ``return `💧 ${$variables.humidity ?? '--'} %`;``)
        - `progressbar`
      - `caep-vertical-layout` (hidden: `return $variables.displayName;`): ghost items
