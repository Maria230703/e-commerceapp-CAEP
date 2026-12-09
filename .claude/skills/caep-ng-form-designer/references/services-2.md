# $services: messages, numbers, dates, theme

Read when a script shows a toast, alert, confirm or inline message, formats numbers or dates, or switches the theme. Dialogs are in `references/services.md`.

## Messages: `messageService`

It is the application's message service: every channel shows in a host element, and without one the call is accepted and nothing is shown.

| Call | Host element | Shows |
|---|---|---|
| `showToast(...messages)` | the application's `caep-toast` | floating, auto-dismissed notification |
| `showMessage(...messages)` | a `caep-message` in the form with the message's `key`; without `key`, the shell's `caep-messages` | inline banner |
| `showAlert(options?)` | the application's `caep-message-dialog` | modal, one button |
| `showConfirm(options?)` | the application's `caep-message-dialog` | modal, accept/cancel with callbacks |

The form adds only its keyed `caep-message` elements, never a `caep-toast` or a `caep-message-dialog` (`references/messaging.md`): one registered by the form would take over from the application's while the form is open.

```javascript
$services.messageService.showToast({
  mode: 'success',   // 'info' | 'success' | 'warn' | 'error' | 'secondary' | 'contrast'
  title: 'Saved', message: 'Customer created', duration: 5000 });
$services.messageService.showMessage({   // a caep-message with key 'form-errors' must exist
  key: 'form-errors', mode: 'error', title: 'Check the form', message: 'Name is required', closable: true });
```

`CaepMessage`: `message`, `title`, `mode` (required, `mode` may be `undefined`), `closable?`, `key?`, `duration?`.

```javascript
$services.messageService.showConfirm({
  header: 'Delete customer', message: 'This cannot be undone.', okLabel: 'Delete', cancelLabel: 'Keep',
  onConfirm: () => { $functions.deleteCustomer(); },
  onCancel: () => { $variables.status = 'cancelled'; } });
```

Alert/confirm options (all optional): `header`, `message`, `icon`, `okLabel`, `okIcon`, `okVisible`, `okFillMode`, `cancelLabel`, `cancelIcon`, `cancelVisible`, `cancelFillMode`, `closable`, `closeOnEscape`, `position`, `key`, `onConfirm`, `onCancel` (the cancel ones are confirm-only). Missing options fall back to the `caep-message-dialog` properties, then to translated defaults. The call returns at once: put the follow-up in `onConfirm`, never `if (showConfirm(...))`.

### Lifetime and clearing

When the page loads another form or is destroyed, it removes the inline messages its scripts showed and closes their pending alerts and confirms without running the callbacks. Toasts are shown by the application's `caep-toast`, so they outlive the form: "Saved" before navigating away is still seen.

| To clear | Call |
|---|---|
| all / one / by key inline messages | `clearMessages()` / `clearMessage(msg)` / `clearMessagesByKey(key)` |
| all / by key toasts | `clearToasts()` / `clearToastsByKey(key?)` |

Never `removeMessages()`, `removeMessage()`, `removeMessagesByKey()`: they edit the history and the banner stays. The declared type `CaepBaseMessageService` lacks the `clear*` methods: the editor may underline them, they exist at runtime, and saving is blocked only by syntax errors.

## Numbers: `numberService`

`locale` is optional and defaults to the app locale. Results for `'it'`:

| Call | Example | Result |
|---|---|---|
| `format(n, locale?)` | `format(1234567.891, 'it')` | `"1.234.567,891"` |
| `parse(text, locale?)` | `parse('1.234,56', 'it')` | `1234.56` |
| `formatCurrency(v, currency?, locale?, display?)` | `formatCurrency(1234.56, 'EUR', 'it')` | `"1234,56 €"` |
| `formatPercent(v, locale?, minFrac = 0, maxFrac = 2)` | `formatPercent(0.256, 'it', 0, 1)` | `"25,6%"` |
| `resolveIntlLocale(locale?)` | | the `Intl` locale used |

- `formatPercent` takes a fraction (`0.256`), not `25.6`.
- `formatCurrency` without `currency` uses the app's default currency and throws when none is configured: pass the ISO code.
- Italian does not group four-digit numbers.
- For editable numbers use `caep-number-input`; the service is for read-only and computed text.

## Dates: `dateTimeService`

Accepts `Date`, timestamp or string (ISO first, then the locale's date format); for API values pass `new Date(value)`. With `day = new Date(2026, 9, 7, 14, 30)`, locale `it`:

| Call | Example | Result |
|---|---|---|
| `format(date, fmt, locale?)` | `format(day, 'dd/MM/yyyy HH:mm')` | `"07/10/2026 14:30"` |
| `formatWithPreset(date, dateFmt, timeFmt?, locale?)` | `formatWithPreset(day, 'medium', 'short', 'it')` | `"7 ott 2026 14:30"` |
| `formatDistance(date, base, locale?)` | base `new Date(2026, 9, 1)` | `"7 giorni"` |
| `formatRelative(date, base, locale?)` | base `new Date(2026, 9, 5)` | `"mercoledì alle 14:30"` |
| `parse(text, locale?)` | `parse('07/10/2026', 'it')` | `Date`, local midnight |
| `localeId` / `getCurrentTimezone()` | | `"it"` / `"Europe/Rome"` |
| `dateFns` | `dateFns.addDays(day, 3)` | the whole `date-fns` library |

Also: `formatDistanceStrict(date, base, locale?)`, `getDateFormatFromLocale(locale?)`, `formatInTimezone(date, fmt, tz?, locale?)`, `toDisplayTimezone(date, tz?)`, `toUtc(date, tz?)` (to serialize what the user picked). Presets: date `short|medium|long|full`, time `short|long|milliseconds`. Formats are `date-fns` tokens (`MM` months, `mm` minutes). Guard nullable dates before `format`.

## Theme: `lightDarkService`

| Call | Result |
|---|---|
| `isDarkMode()` / `currentTheme()` | signals: call them (`boolean` / `'light' \| 'dark'`) |
| `enableDarkMode()` / `enableLightMode()` / `toggleTheme()` | switch and persist |
| `setTheme('light' \| 'dark' \| 'auto')` | `'auto'` follows the browser |
| `getThemeColor(style)` | `style` a color or `{ light, dark }`; returns the current one |
