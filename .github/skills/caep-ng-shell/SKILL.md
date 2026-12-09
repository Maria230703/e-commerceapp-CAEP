---
name: caep-ng-shell
description: "API reference for @caep/ng-shell: provideShell, provideSideMenu, CaepSideMenuService, SideMenuComponent, ShellBreadcrumbComponent and CommandBarComponent. Use when setting up the application shell, side menu, breadcrumb navigation or command bar."
---

# ng-shell

## Setup

Application-shell library providing a side menu, breadcrumb, and command bar that integrate with `NavigationService` (from `@caep/ng-core`) and `CommandManagerService`/`CommandBusService` (from `@caep/ng-command-pattern`). Follows the CAEP URL convention: `/application/domain/scenario/state`.

**Peer dependencies** — `@angular/core ^19.2`, `@angular/router ^19.2`, `@caep/ng-core ^0.0.1`, `@caep/ng-command-pattern ^0.0.1`, `@caep/ng-ui-kit ^0.0.1`, `rxjs ^7.8`.

### Setup — `provideShell()`

```typescript
import { provideShell } from '@caep/ng-shell';

export const appConfig: ApplicationConfig = {
  providers: [
    provideShell({
      sideMenu: {
        taskIdIndex: 2,                     // URL index of the task-id segment (default 2, -1 to disable)
        preserveNavigationFlow: (src, dst) => /* custom logic */ true,
        preserveNavigationFlowOverride: false // false = AND with default, true = custom only
      }
    })
  ]
};
```

| Provider function | What it registers |
|---|---|
| `provideShell(options?)` | Delegates to `provideSideMenu()` internally |
| `provideSideMenu(config?)` | Registers `CaepSideMenuService` and its configuration (task-id index, preserve-navigation flow) |

**`CaepSideMenuConfig`**

| Property | Type | Default | Description |
|---|---|---|---|
| `taskIdIndex` | `number` | `2` | Position of UUID task-id segment in URL; `-1` disables |
| `preserveNavigationFlow` | `(src: CaepSideMenuNavigationArgs, dst: CaepSideMenuNavigationArgs) => boolean` | — | Custom callback for navigation-flow preservation |
| `preserveNavigationFlowOverride` | `boolean` | `false` | When `true` only the custom callback decides; when `false` both default and custom must agree |

## Components

#### `<caep-side-menu>` — `SideMenuComponent`

Wraps `<caep-menu>` from `@caep/ng-ui-kit`, converting `CaepSideMenuEntry[]` to `CaepMenuItem[]` and handling item selection via `NavigationService.navigate()`.

| Selector | `caep-side-menu` |
|---|---|
| Change detection | `OnPush` |
| Standalone | yes |

Behaviour:
- Reads entries from `CaepSideMenuService.entries()` signal.
- Subscribes to `CaepSideMenuService.location$` to auto-select & expand the active item.
- On click converts entry link to `NavigationService.navigate({ application, domain, scenario, state, queryParams })`.
- Supports `preserveNavigation` logic.
- Menu mode (`wide | narrow | hidden`) comes from `CaepSideMenuService.menuMode()`.

#### `<caep-shell-breadcrumb>` — `ShellBreadcrumbComponent`

Wraps `<caep-breadcrumb>` from `@caep/ng-ui-kit`, mapping the `NavigationService.payload().stack` to breadcrumb items.

| Selector | `caep-shell-breadcrumb` |
|---|---|
| Standalone | yes |

Computed items:
```typescript
breadcrumbItems = computed<CaepNavigationItem[]>(() =>
  (navigation.payload()?.stack ?? []).map((item, i) => ({
    id: `breadcrumb-${i}`, index: i, label: item.title || item.state, selectable: true
  }))
);
```

On item click → `NavigationService.slice(index)` to navigate back in the stack.

#### `<caep-command-bar>` — `CommandBarComponent`

Renders a toolbar of command buttons filtered/sorted from the `CommandManagerService` registry, dispatching via `CommandBusService`.

| Selector | `caep-command-bar` |
|---|---|
| Change detection | `OnPush` |
| Standalone | yes |

**Inputs**

| Input | Type | Default | Description |
|---|---|---|---|
| `family` | `string \| undefined` | `undefined` | Only show commands whose metadata `family` matches |
| `include` | `string[] \| undefined` | `undefined` | Allow-list of command IDs |
| `exclude` | `string[] \| undefined` | `undefined` | Deny-list of command IDs |
| `showHidden` | `boolean` | `false` | Include hidden commands (diagnostics) |
| `sortAlphabetically` | `boolean` | `false` | Sort by label instead of registration order |

**Outputs**

| Output | Payload | Description |
|---|---|---|
| `executed` | `{ id: string; args: unknown[] }` | Emits after successful command dispatch |

**Content children**

| Template ref name | Context type | Description |
|---|---|---|
| `#buttonTemplate` | `CommandButtonTemplateContext` | Custom render for each command button |
| `#emptyTemplate` | `void` | Custom empty-state template |

**Public methods**

| Method | Signature | Description |
|---|---|---|
| `label(id)` | `(id: string) => string` | Returns display label (shortDescription → longDescription → id) |
| `meta(id)` | `(id: string) => ICommandMeta \| undefined` | Returns effective metadata |
| `isEnabled(id)` | `(id: string) => boolean` | Evaluates enabled state (supports predicate functions) |
| `invoke(id)` | `(id: string) => Promise<void>` | Dispatches command via bus and emits `executed` |

Usage:
```html
<caep-command-bar family="editor" [exclude]="['debug']" (executed)="onCmd($event)" />

<!-- with custom template -->
<caep-command-bar family="toolbar">
  <ng-template #buttonTemplate let-id let-label="label" let-enabled="enabled" let-invoke="invoke">
    <button [disabled]="!enabled" (click)="invoke(id)">{{ label }}</button>
  </ng-template>
</caep-command-bar>
```

## Models, Services & Tokens

### Models / Types

| Type | Description |
|---|---|
| `CaepSideMenuEntry` | Core menu node: `{ id?, label, icon?, link?, enable?, show?, resource?, children?, lazy?, preserveNavigation?, preserveRootNavigation? }` |
| `CaepSideMenuLink` | `{ kind?: CaepSideMenuLinkKind, url: string \| Omit<CaepSideMenuNavigationArgs,'entry'>, target? }` |
| `CaepSideMenuLinkKind` | Enum: `RouterLink = 'router-link'`, `Link = 'link'` |
| `CaepSideMenuLinkedEntry` | `{ entry: CaepSideMenuEntry, parent?: CaepSideMenuLinkedEntry }` — linked list for ancestor traversal |
| `CaepSideMenuNavigationArgs` | `{ entry, application?, domain?, scenario?, action?, queryParams? }` — all string or string[] |
| `CaepSideMenuMapToUrlOptions` | `{ addStart?: boolean, addTaskId?: boolean }` |
| `CaepSideMenuPreserveNavigationFlowCallback` | `(from: CaepSideMenuNavigationArgs, to: CaepSideMenuNavigationArgs) => boolean` |

**`CaepSideMenuEntry` — full shape**

```typescript
type CaepSideMenuEntry = {
  id?: string;               // auto-generated UUID if omitted
  label: string;             // required display text
  icon?: string;
  link?: CaepSideMenuLink;
  enable?: boolean;          // default true
  show?: boolean;            // default true
  resource?: string;
  children?: Omit<CaepSideMenuEntry, 'preserveRootNavigation'>[];
  lazy?: boolean;            // if true, navigates even when has children
  preserveNavigation?: boolean; // tree-based preserve logic (see service docs)
  preserveRootNavigation?: boolean; // preserves navigation between first level entries
};
```

### `CaepSideMenuService`

Provided by `provideSideMenu()` (not `providedIn: 'root'`). Manages menu entries as a Signal store and handles URL ↔ navigation-args mapping.

**Signals**

| Signal | Type | Description |
|---|---|---|
| `entries` | `Signal<CaepSideMenuEntry[]>` | Read-only current menu entries |
| `menuMode` | `WritableSignal<'wide' \| 'narrow' \| 'hidden'>` | Side menu display mode |

**Observable**

| Property | Type | Description |
|---|---|---|
| `location$` | `Observable<string>` | Router location (hash-based, task-id stripped, shared/replayed) |

**CRUD methods**

| Method | Signature | Description |
|---|---|---|
| `append(...entries)` | `(...entries: CaepSideMenuEntry[]) => CaepSideMenuEntry \| CaepSideMenuEntry[]` | Add entries (auto-generates IDs, sets defaults) |
| `set(...entries)` | `(...entries: CaepSideMenuEntry[]) => CaepSideMenuEntry \| CaepSideMenuEntry[]` | Replace all entries |
| `update(...entries)` | `(...entries: CaepSideMenuEntry[]) => CaepSideMenuEntry \| CaepSideMenuEntry[]` | Update existing entries by ID (recursive search) |
| `createOrUpdate(...entries)` | `(...entries: CaepSideMenuEntry[]) => CaepSideMenuEntry \| CaepSideMenuEntry[]` | Upsert — update if found, append if not |
| `delete(...ids)` | `(...ids: string[]) => CaepSideMenuEntry \| CaepSideMenuEntry[]` | Remove entries by ID |
| `getEntryById(id)` | `(id: string) => CaepSideMenuEntry \| undefined` | Lookup (recursive) |

**State methods**

| Method | Signature | Description |
|---|---|---|
| `isActive(entry, location, deep?, activeEntry?)` | Returns `boolean` | Check if entry (or its descendants when `deep=true`) matches current location |
| `getActiveEntry(location)` | Returns `CaepSideMenuEntry \| null` | Find the most-matching entry by URL segment comparison |
| `setMode(mode)` | `(mode: 'wide' \| 'narrow' \| 'hidden') => void` | Update `menuMode` signal |

**Navigation methods**

| Method | Signature | Description |
|---|---|---|
| `canPreserveNavigation(source, destination)` | `(source: string, dest: CaepSideMenuEntry) => boolean` | Tree-ancestor logic + optional custom callback |
| `mapToUrl(args, options?)` | Returns `string` | Build URL from `{ application, domain, scenario, action, queryParams }` |
| `mapToNavigationArgs(url, hasTaskId?)` | Returns `Partial<CaepSideMenuNavigationArgs>` | Parse URL back into structured args |

**Preserve-navigation algorithm**: traverses ancestor chains of source and destination entries. If any uncommon (non-shared) ancestor explicitly sets `preserveNavigation: false`, returns `false`. Otherwise returns the closest common ancestor's `preserveNavigation` value.

### Import Cheat-Sheet

```typescript
// Setup
import { provideShell, CaepShellProviderOptions } from '@caep/ng-shell';
import { provideSideMenu, CaepSideMenuConfig } from '@caep/ng-shell';

// Components
import { SideMenuComponent } from '@caep/ng-shell';           // selector: caep-side-menu
import { ShellBreadcrumbComponent } from '@caep/ng-shell';    // selector: caep-shell-breadcrumb
import { CommandBarComponent } from '@caep/ng-shell';          // selector: caep-command-bar

// Service
import { CaepSideMenuService } from '@caep/ng-shell';

// Models
import {
  CaepSideMenuEntry, CaepSideMenuLink, CaepSideMenuLinkKind,
  CaepSideMenuLinkedEntry, CaepSideMenuNavigationArgs,
  CaepSideMenuMapToUrlOptions, CaepSideMenuPreserveNavigationFlowCallback,
} from '@caep/ng-shell';
```

> **Code-generation note**: generated CAEP apps that include a shell scaffold wire `provideShell()` in `app.config.ts` with the project's `taskIdIndex`. They use `<caep-side-menu>` inside the sidebar slot of `<caep-shell>` (from `@caep/ng-ui-kit`), `<caep-shell-breadcrumb>` below the toolbar, and `<caep-command-bar>` for contextual action bars filtered by `family`. Menu entries are built from route metadata and fed via `CaepSideMenuService.set(...)`. **Do not** build your own side-menu rendering or manually subscribe to `Router.events` — use `CaepSideMenuService` and its `location$` / `getActiveEntry()` APIs instead.
