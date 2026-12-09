---
name: caep-change-tracker
description: "API reference for @caep/change-tracker: ChangeTracker, ChangeEntry, TrackableEntity, ObjectState and IChangeTrackerEvent. Use when implementing entity change tracking, dirty checking or snapshots of object graphs in pure TypeScript, without Angular."
---

# change-tracker

## Models & Entities

**Dependencies**: `@caep/entities`, `@caep/reflection`
**No Angular dependency** — pure TypeScript EF Core–style change tracking.

### `ObjectState` (enum)

Lifecycle state of a tracked entity:

```typescript
import { ObjectState } from '@caep/change-tracker';

enum ObjectState {
  Detached  = 0,    // not attached to any tracker
  Unchanged = 0x1,  // baseline matches current
  Added     = 0x2,  // pending insert
  Modified  = 0x4,  // one or more properties changed
  Deleted   = 0x8   // marked for deletion
}
```

### `TrackableEntity<TId>`

Extends `BaseEntity<TId>` adding EF Core–style change tracking semantics. **All domain entities in tracked contexts must extend this class.**

```typescript
import { TrackableEntity, ObjectState, ChangeEntry } from '@caep/change-tracker';

abstract class TrackableEntity<TId = any> extends BaseEntity<TId> {
  // Change entry (lazily created) ─────────────────────
  get changeEntry(): ChangeEntry<this>;
  get trackingState(): ObjectState;
  set trackingState(v: ObjectState);
  get concurrencyVersion(): number;

  // Baseline snapshots ────────────────────────────────
  get originalValues(): Readonly<Record<string, any>>;
  get currentValues(): Readonly<Record<string, any>>;
  get modifiedProperties(): string[];

  // Accept / Reject ───────────────────────────────────
  acceptChanges(): void;          // commit current → new baseline, state → Unchanged
  rejectChanges(): void;          // revert to baseline (Added → Detached)
  markDeleted(): void;            // state → Deleted
  attach(): void;                 // Detached → Unchanged (used after deserialization)

  // Lifecycle hooks (override in subclasses) ──────────
  protected beforeAcceptChanges(): void;
  protected afterAcceptChanges(): void;
  protected beforeRejectChanges(): void;
  protected afterRejectChanges(): void;
  protected beforeAttach(): void;
  protected afterAttach(): void;

  // Internal helpers (used by ChangeTracker) ──────────
  __collect(): Record<string, any>;
  __runSilently(cb: () => void): void;
  __bumpConcurrency(): void;
  getCollectionDelta(prop: string): { added: any[]; removed: any[] } | undefined;

  // Static
  static __suppressImmediate: boolean;  // batch mode flag
}
```

**Key patterns:**
- `changeEntry` is lazy — accessing it triggers baseline capture and array proxy initialization.
- `touch()` override performs immediate diffing (per-property) using `deepEqual`, promoting state to `Modified` when deltas are detected.
- `setProperty()` override captures pre-mutation snapshot and fast-paths primitive changes.
- Array properties of `TrackableEntity[]` are automatically wrapped in Proxy to intercept `push`, `unshift`, `splice` — mutations record collection deltas and flip state to `Modified`.
- `acceptChanges()` / `rejectChanges()` expose before/after hooks for custom domain logic.

### `ChangeEntry<T>`

Metadata record for a tracked entity. Maintains original snapshot, modified set, and provides diff/commit/reject at the entity level.

```typescript
import { ChangeEntry, IPropertyChange, PropertyEntry } from '@caep/change-tracker';

class ChangeEntry<T extends TrackableEntity<any>> {
  constructor(entity: T, state: ObjectState);

  readonly entity: T;
  get state(): ObjectState;
  set state(s: ObjectState);
  get originalValues(): Readonly<Record<string, any>>;
  get currentValues(): Readonly<Record<string, any>>;
  get modifiedProperties(): string[];

  captureOriginal(): void;                             // snapshot current as baseline
  markModified(prop: string, original: any, current: any): void;
  recompute(): void;                                   // full diff via deepEqual
  getPropertyChanges(): IPropertyChange[];             // per-property change descriptors
  markPropertyModified(name: string): void;
  markPropertyUnmodified(name: string): void;
  property(name: string): PropertyEntry<T>;            // fluent helper
  getCollectionDelta(prop: string): { added: any[]; removed: any[] } | undefined;
  acceptChanges(): void;
  rejectChanges(): void;
}

interface IPropertyChange {
  name: string;
  originalValue: any;
  currentValue: any;
  isModified: boolean;
}

class PropertyEntry<T extends TrackableEntity<any>> {
  get name(): string;
  get originalValue(): any;
  get currentValue(): any;
  get isModified(): boolean;
  markModified(): void;
  markUnmodified(): void;
}
```

## ChangeTracker, Events & Utilities

### `ChangeTracker`

Unit-of-work coordinator. Manages a collection of `ChangeEntry` instances with EF Core–style lifecycle events.

```typescript
import { ChangeTracker } from '@caep/change-tracker';

class ChangeTracker {
  autoDetectChangesEnabled: boolean;  // default true

  // Entity management ─────────────────────────────────
  attach<T>(entity: T, state?: ObjectState, enforceUnique?: boolean): ChangeEntry<T>;
  add<T>(entity: T, enforceUnique?: boolean): ChangeEntry<T>;       // attach as Added
  delete<T>(entity: T, enforceUnique?: boolean): ChangeEntry<T>;    // attach as Deleted
  detach(entity: TrackableEntity): void;
  update<T>(entity: T): ChangeEntry<T>;            // mark all props as Modified

  // Querying ──────────────────────────────────────────
  entries(state?: ObjectState): ChangeEntry<any>[];
  getEntry<T>(entity: T): ChangeEntry<T> | undefined;
  entry<T>(entity: T): ChangeEntry<T>;              // throws if not tracked
  hasChanges(): boolean;
  count(state?: ObjectState): number;
  getChanges(): ChangeEntry<any>[];                  // Added + Modified + Deleted

  // Batch operations ──────────────────────────────────
  acceptAllChanges(): void;
  rejectAllChanges(): void;
  detectChanges(): void;                             // recompute diffs for all entries
  saveChanges(): { entries: ChangeEntry<any>[] };    // accept + emit saving/saved events

  // Graph traversal ───────────────────────────────────
  trackGraph<T>(root: T, getChildren: (n: any) => any[], options?: ITrackGraphOptions): void;

  // Reload ────────────────────────────────────────────
  reload<T>(entity: T, values: Partial<Record<string, any>>): void;

  // Batch mode ────────────────────────────────────────
  withAutoDetectChangesDisabled<T>(cb: () => T): T;

  // Events ────────────────────────────────────────────
  subscribe(listener: (ev: IChangeTrackerEvent) => void): () => void;  // returns unsubscribe
}
```

### `IChangeTrackerEvent` & `ITrackGraphOptions`

```typescript
import { IChangeTrackerEvent, ChangeTrackerEventKind, ITrackGraphOptions } from '@caep/change-tracker';

type ChangeTrackerEventKind = 'tracked' | 'stateChanged' | 'detached' | 'saving' | 'saved';

interface IChangeTrackerEvent {
  kind: ChangeTrackerEventKind;
  entry: ChangeEntry<any>;
  previousState?: ObjectState;
}

interface ITrackGraphOptions<TNode = any> {
  stateResolver?: (entity: TrackableEntity) => ObjectState;
  onTracked?: (entry: ChangeEntry<any>) => void;
  stopTraversal?: (entity: TrackableEntity) => boolean;
}
```

### Devtools & Utilities

```typescript
// Deep equality utility (cycle-safe, resource-limited)
import { deepEqual, isPlainObject, DeepEqualOptions } from '@caep/change-tracker';

function deepEqual(a: any, b: any, opts?: DeepEqualOptions): boolean;
function isPlainObject(v: any): boolean;

interface DeepEqualOptions {
  maxDepth?: number;         // default 32
  maxNodes?: number;         // default 10_000
  compareDatesByValue?: boolean;  // default false (reference compare)
}

// Devtools overlay (SSR-safe no-op)
import { attachChangeTrackerDevtools, snapshotTracker } from '@caep/change-tracker';

function snapshotTracker(tracker: ChangeTracker): ChangeTrackerSnapshot;
function attachChangeTrackerDevtools(tracker: ChangeTracker, options?: DevtoolsOptions): DevtoolsHandle;
```

### Quick Import Cheat Sheet

```typescript
// Core models
import { TrackableEntity, ChangeEntry, ObjectState, IPropertyChange, PropertyEntry } from '@caep/change-tracker';

// Events & options
import { IChangeTrackerEvent, ChangeTrackerEventKind, ITrackGraphOptions } from '@caep/change-tracker';

// Change tracker service
import { ChangeTracker } from '@caep/change-tracker';

// Utilities
import { deepEqual, isPlainObject, DeepEqualOptions } from '@caep/change-tracker';

// Devtools
import { attachChangeTrackerDevtools, snapshotTracker, ChangeTrackerSnapshot, DevtoolsOptions, DevtoolsHandle } from '@caep/change-tracker';
```

> **Code Generation Note**: `@caep/change-tracker` is a **manually authored** library. However, **CAEP-generated domain entity classes** extend `TrackableEntity<TId>` (not `BaseEntity`) so they automatically gain change tracking semantics. Generated projects produce a `ChangeTracker` instance (often wrapped in an Angular service) that coordinates attach/add/delete/save lifecycle. The codegen also generates `acceptChanges()` / `rejectChanges()` call sites in save and cancel handlers. Generated entity arrays are wrapped with mutation-tracking proxies automatically when assigned to `TrackableEntity` properties. **Do not** manually implement `touch()`, `collectState()`, or `setProperty()` overrides on generated entity classes — the codegen and `TrackableEntity` base class handle these correctly.
