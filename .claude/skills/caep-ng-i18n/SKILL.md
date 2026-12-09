---
name: caep-ng-i18n
description: "API reference for @caep/ng-i18n: I18nService, LocaleService, I18nPipe, provideI18n, provideL10n, provideTranslation, Mstring and enumLabel. Use when implementing translations, locale switching, scoped translation loading or translated enum labels."
---

# ng-i18n

## I18nService, LocaleService & I18nPipe

**Dependencies**: `@angular/common ~19.2.13`, `@angular/core ~19.2.13`, `@caep/common`, `@jsverse/transloco ^8.0.2`, `rxjs ~7.8.2`

Angular i18n layer built on top of [Transloco](https://jsverse.github.io/transloco/). Provides scoped translation loading per library, an `I18nService` for programmatic translation, an `| i18n` pipe for templates, locale management via signals, and `Mstring` (multilingual string) support.

### `I18nService`

Central translation facade. Wraps `TranslocoService` adding dictionary management, `$ref:` cross-reference resolution, `Mstring` support, and fallback logic.

```typescript
import { I18nService } from '@caep/ng-i18n';

@Injectable({ providedIn: 'root' })
class I18nService {
  // Current locale as a readonly Signal
  readonly locale: Signal<string>;

  // Following the texts ───────────────────────────────
  readonly translationsChanged$: Observable<string>;  // for side effects: emits when the texts may have changed
  readonly translationsChanged: Signal<void>;         // for computed: read it to follow the texts
  translation(query: string | Mstring, params?: Record<string, unknown>): Signal<string>;  // translate() as a signal

  // Dictionary management ─────────────────────────────
  getDictionary(locale?: string): Record<string, TranslationValue>;
  setDictionary(locale: string, dict: TranslationDictionary): void;
  upsert(locale: string, entries: TranslationDictionary): void;
  delete(locale: string, key: string): void;

  // Translation ───────────────────────────────────────
  translate(query: string | Mstring | ITranslationEntry, params?: Record<string, unknown>): string;
  get(query: string | Mstring, params?: Record<string, unknown>): string;  // alias for translate

  // Cross-reference resolution ────────────────────────
  resolveRefs(dictionary: TranslationDictionary): TranslationDictionary;

  // Available locales ─────────────────────────────────
  locales(): string[];
}
```

**Translation key resolution:**
1. Looks up key via Transloco (`_transloco.translate(key, params)`).
2. If the value is a function (`TranslationValue`), calls it with `params`.
3. If still missing, falls back to `Mstring.default` or the raw key.

**Cross-reference syntax** (`$ref:`):
```json
{
  "common": { "save": "Save" },
  "form": { "saveButton": "$ref:common.save" }
}
```
The `resolveRefs()` method recursively resolves `$ref:` prefixed values within the same scope.

### `LocaleService`

Manages the active locale using Transloco + Angular `LOCALE_ID`. Exposes a Signal for reactive locale tracking.

```typescript
import { LocaleService } from '@caep/ng-i18n';

@Injectable({ providedIn: 'root' })
class LocaleService {
  getLocale(): string;
  setLocale(locale: string): Promise<LocaleSwitchResult>;  // resolves when the request is settled: 'switched' | 'unchanged' | 'failed' | 'superseded'
  localeSignal(): Signal<string>;  // readonly signal
}
```

**Key behavior:**
- On `setLocale()`, calls `TranslocoService.setActiveLang()` which triggers `langChanges$`.
- The subscription in constructor calls `location.reload()` on language change (when `reloadOnLangChange` is true, which is the default).
- With `reloadOnLangChange: false` the locale switches in place, and only once the dictionary of the new locale is loaded: until then the texts, `getLocale()` and `localeSignal()` stay on the current locale. A language already loaded switches synchronously; overlapping calls apply the last one; a dictionary that cannot be loaded leaves the locale unchanged.
- `I18nService.translationsChanged$` emits the active locale whenever the texts may have changed (locale switched, or its dictionary finished loading). Code that translates eagerly follows it in one of two ways, depending on what it produces:
  - a **derived value** (a `computed`): read `I18nService.translationsChanged()` (the signal twin, no value) inside the `computed`, or use `I18nService.translation(key, params?)`, which returns a `Signal<string>` that follows the texts. Never translate inside an `effect`: it would run again on every change of texts.
  - a **side effect** (setting an input again, re-validating a control, applying translations to Optimus UI): subscribe to `translationsChanged$`. The Form Designer does it for the element properties bound to i18n keys.

### `I18nPipe` (`| i18n`)

Impure pipe for template translation. Listens to `I18nService.translationsChanged$` and re-evaluates automatically, also when the dictionary of the active locale arrives after the switch.

```typescript
import { I18nPipe } from '@caep/ng-i18n';

// Template usage:
// {{ 'scope.feature.key' | i18n }}
// {{ 'scope.feature.key' | i18n: { count: 5 } }}
// {{ mstringObj | i18n }}
```

Accepts `string | Mstring` as input + optional `params` object. Delegates to `I18nService.translate()`.

## provideI18n() & provideTranslation()

### `provideI18n()`

Root-level provider factory. Configures Transloco + `I18nService` + locale initialization in one call.

```typescript
import { provideI18n, II18nConfig } from '@caep/ng-i18n';

// In app.config.ts:
provideI18n({
  availableLangs: ['en', 'it'],
  defaultLocale: 'en',
  getCurrentLocale: () => navigator.language.split('-')[0],
  optimizations: environment.production,
  loader: MyCustomTranslocoLoader,     // optional custom loader
  reloadOnLangChange: true,            // default true
  dictionaries: {                      // optional inline dictionaries
    en: { common: { save: 'Save' } },
    it: { common: { save: 'Salva' } }
  }
})
```

### `provideTranslation()`

**Library-scoped translation loader.** Each CAEP library registers its own i18n scope to load translation files from its assets folder at app init.

```typescript
import { provideTranslation, TranslationConfig } from '@caep/ng-i18n';

// In library providers:
export function provideMyLibraryI18n(): EnvironmentProviders {
  return provideTranslation({
    scope: 'myLibrary',           // prefix used in translate() calls
    path: 'assets/my-library',    // folder containing en.json, it.json, etc.
    extension: 'json'             // default 'json'
  });
}
```

**How scoped translations work:**
1. `provideTranslation()` registers an `APP_INITIALIZER` that loads `{path}/{locale}.{extension}` via `HttpClient`.
2. The loaded JSON is wrapped under the scope key: `{ [scope]: loadedJson }` and merged into the active dictionary via `I18nService.setDictionary()`.
3. In code, keys must be prefixed with the scope: `this._i18n.translate('myLibrary.feature.key')`.
4. In JSON files, keys are **NOT** prefixed with the scope (the scope wrapping is automatic).
5. It also registers a loader in `I18N_LOCALE_LOADERS`: with `reloadOnLangChange: false`, `LocaleService.setLocale()` loads the scope's file for the new locale (once per locale) before switching, and keeps the current locale if it cannot be loaded.

Anything else a locale needs before an in-place switch can register its own loader: `{ provide: I18N_LOCALE_LOADERS, multi: true, useValue: (locale: string) => Promise<void> | void }` (return nothing when the locale is already loaded). `provideUiKitI18n()` does it for the Optimus UI translations. Code that translates eagerly (outside the `i18n` pipe) subscribes to `I18nService.translationsChanged$` and translates again.

**Example:**
```typescript
// JSON: assets/my-library/en.json
{ "errors": { "notFound": "Item not found" } }

// Service code:
this._i18n.translate('myLibrary.errors.notFound')
//                    ^^^^^^^^^^ scope prefix added here, NOT in JSON
```

## Models, Types, Utilities & Tokens

### Core Models & Types

```typescript
import {
  II18nConfig,
  TranslationDictionary, MaterializedTranslationDictionary,
  TranslationValue,
  TranslationConfig,
  ITranslationEntry,
  Mstring,
  GetCurrentLocaleCallBack,
  I18nLoader
} from '@caep/ng-i18n';
```

**`II18nConfig`** — Root configuration:

```typescript
interface II18nConfig {
  availableLangs: string[];
  defaultLocale?: string;                              // default 'en'
  dictionaries?: Record<string, TranslationDictionary>;
  getCurrentLocale?: GetCurrentLocaleCallBack;          // () => string | Promise | Observable
  optimizations?: boolean;                              // prod mode for Transloco
  loader?: Type<TranslocoLoader>;                       // custom loader class
  reloadOnLangChange?: boolean;                         // default true
}
```

**`TranslationDictionary`** — Nested key-value map:
```typescript
type TranslationDictionary = { [key in string]?: TranslationValue | TranslationDictionary };
```

**`TranslationValue`** — String or dynamic function:
```typescript
type TranslationValue = string | ((params?: Record<string, unknown>) => string);
```

**`Mstring`** — Multilingual string descriptor:
```typescript
interface Mstring {
  key: string;       // translation key
  default: string;   // fallback value in base language
}
```

**`TranslationConfig`** — Scoped translation loader config:
```typescript
type TranslationConfig = {
  scope: string;
  path?: string;       // default 'assets'
  extension?: string;  // default 'json'
};
```

### Utilities

```typescript
// Materialize a dictionary (evaluate function values to strings)
import { materialize } from '@caep/ng-i18n';
function materialize(dict: TranslationDictionary): MaterializedTranslationDictionary;

// Type guard for Mstring
import { isMstring } from '@caep/ng-i18n';
function isMstring(value: unknown): value is Mstring;
```

### Enum Labels

Translates the members of an enum through its `EnumDescriptor` (see `@caep/common`). Replaces the hand
written option arrays kept aligned with the enum and the helpers that built i18n keys by hand.

| Export | Description |
|---|---|
| `enumOptions(descriptor, i18n)` | One `{ label, value }` per member, in declaration order. |
| `enumLabel(descriptor, value, i18n)` | The label of one member, reading the value through the descriptor. |
| `CaepEnumLabelPipe` (`enumLabel`) | Impure pipe for templates. |
| `CaepEnumOption<TValue>` | `{ label: string; value: TValue }`. |

```html
{{ ticket.status | enumLabel: TicketStatusEnum }}
```

A member with no translation falls back to **its own name** (`InProgress`), never to the full
key (`enums.TicketStatus.InProgress`), which would be unreadable in a dropdown. That also makes
untranslated entries easy to find: their label still equals the member name.

The pipe is impure, like `I18nPipe`: a pure pipe would not re-evaluate on a locale change and
would leave the previous language on screen.

### Injection Token

```typescript
import { I18N_CONFIG } from '@caep/ng-i18n';
// InjectionToken<II18nConfig>
```

### Quick Import Cheat Sheet

```typescript
// Services
import { I18nService, LocaleService } from '@caep/ng-i18n';

// Pipe
import { I18nPipe } from '@caep/ng-i18n';

// Provider factories
import { provideI18n } from '@caep/ng-i18n';
import { provideTranslation } from '@caep/ng-i18n';

// Models & types
import { II18nConfig, TranslationConfig } from '@caep/ng-i18n';
import { TranslationDictionary, MaterializedTranslationDictionary, TranslationValue } from '@caep/ng-i18n';
import { Mstring, ITranslationEntry } from '@caep/ng-i18n';
import { GetCurrentLocaleCallBack, I18nLoader } from '@caep/ng-i18n';

// Utilities
import { materialize, isMstring } from '@caep/ng-i18n';

// Token
import { I18N_CONFIG } from '@caep/ng-i18n';
```

> **Code Generation Note**: `@caep/ng-i18n` is a **manually authored** library. However, **CAEP-generated projects** include `provideI18n()` in their bootstrap configuration (within `app.config.ts` or `provideCaep()`) with the correct `availableLangs`, `defaultLocale`, and a custom `TranslocoLoader`. Each generated CAEP library registers its own scoped translations via `provideTranslation({ scope: '...', path: 'assets/...' })` — these provider calls are generated in `*-i18n-providers.ts` files. Generated component templates use the `| i18n` pipe exclusively (no hard-coded strings). Generated services use `I18nService.translate('scope.key', params)` for programmatic translations. Translation JSON files (`en.json`, `it.json`) under each library's `assets/` folder are generated with the correct key structure (without scope prefix in the JSON). **Do not** hard-code user-facing strings, create duplicate `provideI18n()` calls, or prefix keys inside JSON files with the scope name — the scoping mechanism handles this automatically.
