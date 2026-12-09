---
name: caep-ng-common
description: "API reference for @caep/ng-common: LoggerService, provideLogger, LogLevel, CaepComponentOutletDirective, AsBooleanPipe, CaepDeepValuePipe, signal helper types and DOM utilities. Use when logging, rendering components dynamically or using shared Angular utilities."
---

# ng-common

## Logger System

**Package**: `@caep/ng-common`
**Dependencies**: `@angular/core ~19.2.13`, `@angular/common ~19.2.13`, `@angular/platform-browser ~19.2.13`, `@caep/common`

### Logger System

#### `LogLevel` Enum

```typescript
import { LogLevel } from '@caep/ng-common';

enum LogLevel {
  TRACE = 0,
  DEBUG = 1,
  INFO = 2,
  WARN = 3,
  ERROR = 4,
  FATAL = 5
}
```

#### `ILogEntry` Interface

```typescript
import { ILogEntry } from '@caep/ng-common';

interface ILogEntry {
  timestamp: Date;
  level: LogLevel;
  message: string;
  context?: string;
  data?: any;
  color?: string;
  tags?: string[];
  userId?: string;
  methodName?: string;
}
```

#### `LoggerService` (Abstract Base)

```typescript
import { LoggerService } from '@caep/ng-common';

abstract class LoggerService {
  protected isEnabled: boolean;
  protected minLevel: LogLevel;
  public enable(): void;
  public disable(): void;
  public abstract log(entry: ILogEntry): void | Promise<void>;
  public trace(msg: string, opts?: Partial<ILogEntry>): void;
  public debug(msg: string, opts?: Partial<ILogEntry>): void;
  public info(msg: string, opts?: Partial<ILogEntry>): void;
  public warn(msg: string, opts?: Partial<ILogEntry>): void;
  public error(msg: string, opts?: Partial<ILogEntry>): void;
  public fatal(msg: string, opts?: Partial<ILogEntry>): void;
  public clear(): void;
  public logObject(obj: any, opts?: Partial<ILogEntry>): void;
}
```

#### `ConsoleLoggerService`
Default implementation — logs to browser console with level-based coloring.

```typescript
import { ConsoleLoggerService } from '@caep/ng-common';

@Injectable({ providedIn: 'root' })
class ConsoleLoggerService extends LoggerService {
  // Logs to console with [LEVEL] [context] prefix and optional CSS color
}
```

#### `LOGGER_ENABLED` Token & `provideLogger()`

```typescript
import { LOGGER_ENABLED, provideLogger } from '@caep/ng-common';

// Token — default true, controls LoggerService.isEnabled
const LOGGER_ENABLED: InjectionToken<boolean>;

// Provider function
provideLogger(
  loggerClass?: typeof LoggerService,  // default: ConsoleLoggerService
  minLevel?: LogLevel                  // default: LogLevel.INFO
): Provider[];
```

**Usage in `app.config.ts`:**
```typescript
import { provideLogger, LogLevel } from '@caep/ng-common';

export const appConfig: ApplicationConfig = {
  providers: [
    provideLogger(ConsoleLoggerService, LogLevel.DEBUG),
  ]
};
```

## Directives & Pipes

### Directives

#### `CaepComponentOutletDirective`
Enhanced `NgComponentOutlet` with a `componentRendered` output event.

```typescript
import { CaepComponentOutletDirective } from '@caep/ng-common';

// selector: [caepComponentOutlet]
// exportAs: caepComponentOutlet
@Directive({ selector: '[caepComponentOutlet]', exportAs: 'caepComponentOutlet' })
class CaepComponentOutletDirective<T extends object> extends NgComponentOutlet<T> {
  @Input({ alias: 'caepComponentOutlet' }) ngComponentOutlet: Type<T> | null;
  readonly componentRendered = output<ComponentRef<T>>(); // emits after dynamic component renders
}
```

**Template usage:**
```html
<ng-container *caepComponentOutlet="dynamicComponent; componentRendered: onRendered($event)" />
```

### Pipes

| Pipe | Selector | Purpose |
|------|----------|---------|
| `AsBooleanPipe` | `asBoolean` | Casts value (or `value[key]`) to `boolean` |
| `AsStringPipe` | `asString` | Casts value (or `value[key]`) to `string` |
| `AsUnknownPipe` | `asUnknown` | Casts value (or `value[key]`) to `unknown` |
| `CaepDeepValuePipe` | `caepDeepValue` | Retrieves nested value via dot-path (e.g., `'a.b.c'`) |
| `CaepHighlightPipe` | `caepHighlight` | Wraps search matches in `<mark>` tags (returns `SafeHtml`) |

**Usage examples:**
```html
<!-- Type casting pipes -->
<span>{{ item | asBoolean }}</span>
<span>{{ item | asString:'name' }}</span>
<span>{{ item | asUnknown:'data' }}</span>

<!-- Deep value access -->
<span>{{ dataObj | caepDeepValue:'address.city' }}</span>

<!-- Search highlighting -->
<span [innerHTML]="text | caepHighlight:searchTerm"></span>
```

## Signals, DOM & Component Utilities

### Signal Utility Types

```typescript
import {
  UnwrapSignal,
  UnwrapInputSignal,
  FilterSignals,
  FilterInputSignals,
  FilterOutputSignals,
  RecordOfInputSignals,
  RecordOfOutputSignals
} from '@caep/ng-common';
```

| Type | Description |
|------|-------------|
| `UnwrapSignal<T>` | If T is `Signal<U>`, returns U; otherwise T |
| `UnwrapInputSignal<T>` | Unwraps `InputSignal<U>` or `InputSignalWithTransform<_, V>` |
| `FilterSignals<T>` | Subset of T containing only Signal properties |
| `FilterInputSignals<T>` | Subset of T containing only `InputSignal` and `ModelSignal` properties |
| `FilterOutputSignals<T>` | Subset of T containing only `OutputEmitterRef` properties |
| `RecordOfInputSignals<T>` | Maps input signal keys to their unwrapped value types (optional) |
| `RecordOfOutputSignals<T>` | Maps output signal keys to their emitted value types (optional) |

**Example:**
```typescript
class MyComponent {
  readonly data = input<string[]>();
  readonly disabled = input<boolean>();
  readonly onChange = output<string>();
  readonly hidden = false;
}

// RecordOfInputSignals<MyComponent> => { data?: string[], disabled?: boolean }
// RecordOfOutputSignals<MyComponent> => { onChange?: string }
```

### DOM Utilities

```typescript
import { appendChildStyle, appendChildLink, removeChild, generateRandomClass } from '@caep/ng-common';
```

All DOM functions support **two overloads**: one with `Injector` (uses injection context to get `Renderer2` and `ElementRef`) and one with explicit `Renderer2` + `HTMLElement`.

| Function | Description |
|----------|-------------|
| `appendChildStyle(cssCode, injectorOrRenderer, parentElement?)` | Creates and appends a `<style>` element |
| `appendChildLink(options, injectorOrRenderer, parentElement?)` | Creates and appends a `<link>` element |
| `removeChild(childElement, injectorOrRenderer, parentElement?)` | Removes an element from the DOM |
| `generateRandomClass(prefix?)` | Returns a random CSS class name (e.g., `'css-a3f8k2'`) |

**`LinkElementOptions` type** — strongly-typed options for `<link>` elements:
```typescript
import { LinkElementOptions } from '@caep/ng-common';

type LinkElementOptions = {
  rel?: 'stylesheet' | 'icon' | 'manifest' | 'preload' | (string & {});
  href?: string;
  type?: 'text/css' | 'image/png' | 'image/svg+xml' | (string & {});
  media?: 'all' | 'print' | 'screen' | (string & {});
  as?: 'script' | 'style' | 'font' | 'image' | (string & {});
  crossorigin?: '' | 'anonymous' | 'use-credentials';
  integrity?: string;
  referrerPolicy?: ReferrerPolicy;
  disabled?: boolean;
  title?: string;
  id?: string;
  className?: string;
  dataset?: Record<string, string>;
};
```

### Component Utilities

```typescript
import { getHostDirectives, getComponentDefinition, hasInput, hasOutput } from '@caep/ng-common';
```

| Function | Description |
|----------|-------------|
| `getHostDirectives(type)` | Returns array of host directives from component metadata |
| `getComponentDefinition(type)` | Returns Angular's internal `ɵcmp` component definition |
| `hasInput(type, inputName)` | Checks if a component has a specific `@Input` / `input()` |
| `hasOutput(type, outputName)` | Checks if a component has a specific `@Output` / `output()` |

### Injector Utilities

```typescript
import { isInjector } from '@caep/ng-common';

// Checks if value is an Angular Injector (NodeInjector or EnvironmentInjector)
// Uses constructor name walk since instanceof Injector doesn't work (abstract class)
isInjector(value: unknown): value is Injector;
```

### Provider Utilities

```typescript
import { provideMergeAncestors } from '@caep/ng-common';

// Merges an array token across the DI hierarchy (parent + local values)
provideMergeAncestors<T extends Array<unknown>>(token: ProviderToken<T>, localValue: T): Provider;
```

**Usage:**
```typescript
providers: [
  provideMergeAncestors(MY_PLUGINS_TOKEN, [LocalPlugin1, LocalPlugin2])
  // Result: [...parentPlugins, LocalPlugin1, LocalPlugin2]
]
```

### Internal Types

```typescript
// Angular compiler metadata types (internal, rarely used directly)
import { AssertComponent, ɵcmp, ɵcmpHostDirective } from '@caep/ng-common';

type AssertComponent = Type<unknown> & { ɵcmp: ɵcmp };
type ɵcmp = { hostDirectives: ɵcmpHostDirective[] };
type ɵcmpHostDirective = { directive: Type<unknown>, inputs: Record<string, string>, outputs: Record<string, string> };
```

### Quick Import Cheat Sheet

```typescript
// Logger
import { LoggerService, ConsoleLoggerService, LogLevel, ILogEntry, LOGGER_ENABLED, provideLogger } from '@caep/ng-common';

// Directives
import { CaepComponentOutletDirective } from '@caep/ng-common';

// Pipes
import { AsBooleanPipe, AsStringPipe, AsUnknownPipe, CaepDeepValuePipe, CaepHighlightPipe } from '@caep/ng-common';

// Signal Types
import { UnwrapSignal, UnwrapInputSignal, FilterSignals, FilterInputSignals, FilterOutputSignals } from '@caep/ng-common';
import { RecordOfInputSignals, RecordOfOutputSignals } from '@caep/ng-common';

// DOM Utilities
import { appendChildStyle, appendChildLink, removeChild, generateRandomClass } from '@caep/ng-common';
import { LinkElementOptions } from '@caep/ng-common';

// Component Utilities
import { getHostDirectives, getComponentDefinition, hasInput, hasOutput } from '@caep/ng-common';

// Injector & Provider Utilities
import { isInjector } from '@caep/ng-common';
import { provideMergeAncestors } from '@caep/ng-common';
```

> **Code Generation Note**: `@caep/ng-common` is a **manually authored** utility library. None of its own components are generated by schematics. However, **CAEP-generated projects** use these utilities in **generated code** — e.g. generated components may import `CaepComponentOutletDirective` for dynamic rendering, generated templates use `asBoolean`/`asString`/`caepDeepValue` pipes, and the logger system is automatically configured in the generated `app.config.ts` via `provideCaep()` (which internally calls `provideLogger()`). Signal utility types (`RecordOfInputSignals`, `RecordOfOutputSignals`) appear in generated component wrappers. When working on a CAEP-based project, many of these imports will already be present — **do not remove or duplicate them**.
