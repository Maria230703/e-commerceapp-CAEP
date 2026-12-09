# Sample: weather dashboard

Read when a self-contained page loads remote data on start, searches with a filterable select,
shows a loading skeleton and repeats a list of cards.

## What it shows

- The page `init` event awaits an async function; a button re-runs it.
- `caep-select` with server-side search: the `filtered` event calls a function that reassigns
  the `options` variable; the `item` zone holds an option template reading
  `$template.value.option`; `changed` receives the chosen value as `$event`.
- Loading state: a layout of `caep-ghost-item` shown while the data is missing, and the real
  content with the opposite `hidden` condition.
- A 7-day forecast repeater (`field: $variables.days`) whose children read `$item.value.*` and
  call a pure helper function with the item value as argument.
- A `caep-breadcrumb` whose `items` script maps a history array; `itemSelected` reads `$event.index`.
- Browser APIs (`navigator.geolocation`, `fetch`) inside functions; errors as toasts.
- An API that needs a key goes through a server proxy path held in a variable
  (`/api/proxy/<name>`): the key never appears in the form.

## Variables

| Name | Type | Initial value |
|---|---|---|
| `latitude`, `longitude`, `temperature`, `humidity`, `weatherCode` | number | `null` |
| `location`, `city`, `country` | string | `null` |
| `days` | array | `[{},{},{},{},{},{},{}]` (7 placeholders so the skeleton repeats) |
| `locations` | array | `null` (select options) |
| `history` | array | `[]` |

## Functions

**`getWeatherIcon(code)`** string: maps WMO codes to an emoji
(`if ([0].includes(code)) return '☀️'; ...`, six more ranges, default `'🌈'`).

**`loadLocations(q)`** async

```ts
let data = [];
if (q) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=10&format=json`;
  const json = await (await fetch(url)).json();
  data = json?.results?.map(item => ({
    label: item.name + ', ' + item.country,
    value: { location: item.name + ', ' + item.country, lat: item.latitude, lon: item.longitude }
  })) || [];
}
$variables.locations = data;
```

**`getWeather()`** async

```ts
$variables.location = undefined;
const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${$variables.latitude}&longitude=${$variables.longitude}&current=temperature_2m,relative_humidity_2m,weather_code&daily=temperature_2m_min,temperature_2m_max,weather_code&timezone=auto`);
const json = await res.json();
const days = [];
for (let i = 0; i < 7; i++) {
  days.push({ time: json.daily?.time[i], min: json.daily?.temperature_2m_min[i],
              max: json.daily?.temperature_2m_max[i], code: json.daily?.weather_code[i] });
}
$variables.temperature = json.current.temperature_2m;
$variables.humidity = json.current.relative_humidity_2m;
$variables.weatherCode = json.current.weather_code;
$variables.days = days;
// reverse geocoding fills city and country, then:
$variables.location = $variables.city + ', ' + $variables.country;
$variables.history = [...($variables.history || []),
  { id: ($variables.history || []).length, location: $variables.city, lat: $variables.latitude, lon: $variables.longitude }];
```

**`loadWeather()`** async

```ts
if (!navigator.geolocation) {
  $services.messageService.showToast({ message: 'Geolocation not supported', mode: 'error' });
  return;
}
navigator.geolocation.getCurrentPosition(async (pos) => {
  $variables.latitude = pos.coords.latitude;
  $variables.longitude = pos.coords.longitude;
  await $functions.getWeather();
}, () => {
  $services.messageService.showToast({ message: 'Position unavailable', mode: 'error' });
});
```

## Tree

- `caep-page` (init: `await $functions.loadWeather();`)
  - `caep-grid-layout` > `caep-row` > `caep-column`
    - `caep-vertical-layout`
      - `caep-title` (text: `Weather`), `caep-title` (text: script on `$variables.city` / `country`)
      - `caep-breadcrumb` (items: script mapping `$variables.history`; itemSelected: reads `$event.index`)
      - `caep-select` (options: `return $variables.locations;`, placeholder: `Search a city...`;
        filtered: `$functions.loadLocations($event.filter ?? $event)`;
        changed: sets latitude/longitude from `$event`, then `getWeather()`)
        - `caep-icon`, `caep-text` (zone `item`; text: `return $template.value.option?.value.location;`)
      - `caep-vertical-layout` (hidden: `return !$variables.location`)
        - `caep-text` (text: `Current conditions`)
        - `caep-text` (text: `return $functions.getWeatherIcon($variables.weatherCode);`)
        - `caep-horizontal-layout` > two `caep-text`
          (text: ``return `🌡️ ${$variables.temperature ?? '--'} °C`;``, same for humidity)
      - `caep-vertical-layout` (hidden: `return !!$variables.location`): three `caep-ghost-item`
      - `caep-horizontal-layout`
        - `caep-vertical-layout` (field: `$variables.days`, repeater; hidden: `return !$variables.location`)
          - `caep-text` (day name from `$item.value.time`)
          - `caep-text` (text: `return $functions.getWeatherIcon($item.value.code);`)
          - `caep-horizontal-layout` > two `caep-text` (``return `🔻${$item.value.min ?? '--'} °C`;``, same for max)
        - `caep-vertical-layout` (same `field`, repeater; hidden: `return !!$variables.location`):
          ghost items per day
      - `caep-button` (text: `📍 Use current position`, fillMode: `outlined`;
        clicked: `await $functions.loadWeather();`)
