---
name: caep-data-structures
description: "API reference for @caep/data-structures: DateOnly, DateRange, TimeOnly and TimeSpan value types, plus Dictionary, List and Ref collections. Use when working with dates without time, time of day, durations, date ranges or typed key-value and list collections."
---

# data-structures

## DateOnly & DateRange

**Package**: `@caep/data-structures`
**Dependencies**: `@caep/common`
**No Angular dependency** — pure TypeScript data structure classes.

### `DateOnly`

Date without time. Extends native `Date`.

```typescript
import { DateOnly, toDateOnly } from '@caep/data-structures';

class DateOnly extends Date { }

// Converter: strips time portion and adjusts timezone
toDateOnly(date: Date): DateOnly | null;
```

**Usage:**
```typescript
const dateOnly = toDateOnly(new Date('2025-06-15T14:30:00'));
// => DateOnly representing 2025-06-15 at midnight (UTC-adjusted)
```

### `DateRange`

Represents a date range with start and end.

```typescript
import { DateRange } from '@caep/data-structures';

class DateRange {
  constructor(start: Date, end: Date);
  get start(): Date;
  set start(value: Date);
  get end(): Date;
  set end(value: Date);
}
```

## TimeOnly & TimeSpan

### `TimeOnly`

Time without date. Uses compile-time safe `Hours`, `Minutes`, `Seconds`, `Milliseconds` types from `@caep/common`.

```typescript
import { TimeOnly, toTimeOnly } from '@caep/data-structures';

class TimeOnly {
  constructor(hours: Hours, minutes: Minutes, seconds?: Seconds, milliseconds?: Milliseconds);

  hours: Hours;
  minutes: Minutes;
  seconds: Seconds;
  milliseconds: Milliseconds;

  toMilliseconds(): number;
  toString(): string;            // "HH:mm:ss.SSS"
  equals(other: TimeOnly): boolean;

  static fromMilliseconds(ms: number): TimeOnly;
  static now(): TimeOnly;
  static parse(timeString: string): TimeOnly; // parses "HH:mm:ss.SSS"
}

// Converter: extracts time from Date
toTimeOnly(date: Date): TimeOnly | null;
```

**Usage:**
```typescript
import { toTime } from '@caep/common';
const t = toTime(14, 30, 0, 0);
const time = new TimeOnly(t.hours, t.minutes, t.seconds, t.milliseconds);
time.toString(); // "14:30:00.000"

const now = TimeOnly.now();
const parsed = TimeOnly.parse('09:15:30.500');
```

### `TimeSpan`

.NET-style time interval with ticks precision. Modeled after `System.TimeSpan`.

```typescript
import { TimeSpan } from '@caep/data-structures';

class TimeSpan {
  // Static constants
  static readonly ticksPerMillisecond: number; // 10000
  static readonly ticksPerSecond: number;
  static readonly ticksPerMinute: number;
  static readonly ticksPerHour: number;
  static readonly ticksPerDay: number;
  static readonly zero: TimeSpan;
  static readonly minValue: TimeSpan;
  static readonly maxValue: TimeSpan;

  // Static factory methods
  static fromDays(value: number): TimeSpan;
  static fromHours(value: number): TimeSpan;
  static fromMinutes(value: number): TimeSpan;
  static fromSeconds(value: number): TimeSpan;
  static fromMilliseconds(value: number): TimeSpan;
  static fromTicks(value: number): TimeSpan;
  static parse(s: string): TimeSpan;  // "[-][d.]hh:mm[:ss[.fff]]"

  // Constructor
  constructor(args?: TimeSpanParams);

  // Component getters (integer parts)
  get days(): number;
  get hours(): number;         // -23..23
  get minutes(): number;       // -59..59
  get seconds(): number;       // -59..59
  get milliseconds(): number;  // -999..999

  // Total getters (fractional)
  get totalDays(): number;
  get totalHours(): number;
  get totalMinutes(): number;
  get totalSeconds(): number;
  get totalMilliseconds(): number;

  // Operations
  add(ts: TimeSpan): TimeSpan;
  subtract(ts: TimeSpan): TimeSpan;
  compareTo(ts: TimeSpan): number;    // -1, 0, 1
  duration(): TimeSpan;               // absolute value
  equal(ts: TimeSpan): boolean;
  negate(): TimeSpan;
  toString(): string;                 // "[d.]hh:mm:ss[.fff]"
}
```

#### `TimeSpanParams` (constructor parameter type)

```typescript
import {
  TimeSpanParams,
  ITimeSpanTicksParams,
  ITimeSpanWithHoursMinutesAndSecondsParams,
  ITimeSpanWithDaysParams,
  ITimeSpanWithMillisecondsParams
} from '@caep/data-structures';

// Union type accepted by TimeSpan constructor
type TimeSpanParams =
  | ITimeSpanWithHoursMinutesAndSecondsParams  // { hours, minutes, seconds }
  | ITimeSpanWithDaysParams                    // { days, hours, minutes, seconds }
  | ITimeSpanWithMillisecondsParams            // { days, hours, minutes, seconds, milliseconds }
  | ITimeSpanTicksParams;                      // { ticks }

interface ITimeSpanWithHoursMinutesAndSecondsParams {
  hours: number; minutes: number; seconds: number;
}
interface ITimeSpanWithDaysParams extends ITimeSpanWithHoursMinutesAndSecondsParams {
  days: number;
}
interface ITimeSpanWithMillisecondsParams extends ITimeSpanWithDaysParams {
  milliseconds: number;
}
interface ITimeSpanTicksParams {
  ticks: number;
}
```

**Usage:**
```typescript
// From components
const span1 = new TimeSpan({ hours: 2, minutes: 30, seconds: 0 });
const span2 = new TimeSpan({ days: 1, hours: 12, minutes: 0, seconds: 0 });
const span3 = new TimeSpan({ ticks: 36000000000 }); // 1 hour

// From factory methods
const oneHour = TimeSpan.fromHours(1);
const halfDay = TimeSpan.fromDays(0.5);

// From string
const parsed = TimeSpan.parse('1.02:30:00'); // 1 day, 2 hours, 30 minutes

// Arithmetic
const total = span1.add(oneHour);
const diff = span2.subtract(span1);
console.log(total.toString()); // "03:30:00"
```

## Dictionary, List, Ref & Imports

### `Dictionary<TKey, TValue>`

Typed key-value collection (similar to .NET `Dictionary<TKey, TValue>`).

```typescript
import { Dictionary } from '@caep/data-structures';

class Dictionary<TKey, TValue> {
  get keys(): TKey[];
  get values(): TValue[];
  get count(): number;

  get(key: TKey): TValue;                // throws if key not found
  set(key: TKey, value: TValue): void;   // upserts
  add(key: TKey, value: TValue): void;   // throws if key exists
  remove(key: TKey): boolean;
  containsKey(key: TKey): boolean;
  containsValue(value: TValue): boolean;
  clear(): void;
}
```

> **Note**: `Dictionary` class (from `@caep/data-structures`) is different from the `Dictionary<T, K>` utility type (from `@caep/common` which is `Partial<Record<T, K>>`). The class provides .NET-style dictionary semantics with error handling.

### `List<T>`

Typed list collection (similar to .NET `List<T>`).

```typescript
import { List } from '@caep/data-structures';

class List<T> {
  get count(): number;

  get(index: number): T;
  set(index: number, item: T): void;
  add(item: T): void;
  addRange(collection: T[]): void;
  insert(index: number, item: T): void;
  insertRange(index: number, collection: T[]): void;
  remove(item: T): boolean;
  removeAt(index: number): void;
  removeRange(index: number, count: number): void;
  contains(item: T): boolean;
  indexOf(item: T, index?: number): number;
  lastIndexOf(item: T, index?: number): number;
  forEach(action: (item: T) => void): void;
  reverse(index?: number, count?: number): void;
  sort(index?: number, count?: number): void;
  toArray(): T[];
  clear(): void;
}
```

### `Ref<T>`

Pass-by-reference wrapper. Supports three modes: ByVal, ByRef (model+property), and getter/setter.

```typescript
import { Ref, IRef, RefValue } from '@caep/data-structures';

interface IRef<TValue = unknown> {
  value: TValue;
}

type RefValue<T, K = undefined> = K extends undefined ? T : K extends keyof T ? T[K] : T;

class Ref<T, K extends keyof T = never> implements IRef {
  get value(): RefValue<T, K>;
  set value(val: RefValue<T, K>);

  constructor(value: T);                              // ByVal
  constructor(model: T, prop: K);                     // ByRef (property binding)
  constructor(get: () => T, set: (val: T) => void);  // Getter/Setter
}
```

**Usage:**
```typescript
// ByVal — holds a copy
const ref1 = new Ref<number>(42);
ref1.value; // 42

// ByRef — bound to model property
const model = { name: 'hello', count: 5 };
const ref2 = new Ref(model, 'count');
ref2.value;       // 5
ref2.value = 10;  // model.count is now 10

// Getter/Setter — bound to local variable
let x = 100;
const ref3 = new Ref(() => x, (v) => x = v);
ref3.value;       // 100
ref3.value = 200; // x is now 200
```

### Quick Import Cheat Sheet

```typescript
// Date/Time structures
import { DateOnly, toDateOnly } from '@caep/data-structures';
import { DateRange } from '@caep/data-structures';
import { DateTime } from '@caep/data-structures';
import { TimeOnly, toTimeOnly } from '@caep/data-structures';
import { TimeSpan, TimeSpanParams } from '@caep/data-structures';
import { ITimeSpanTicksParams, ITimeSpanWithDaysParams } from '@caep/data-structures';
import { ITimeSpanWithHoursMinutesAndSecondsParams, ITimeSpanWithMillisecondsParams } from '@caep/data-structures';

// Collections
import { Dictionary } from '@caep/data-structures';
import { List } from '@caep/data-structures';

// Reference
import { Ref, IRef, RefValue } from '@caep/data-structures';
```

> **Code Generation Note**: `@caep/data-structures` is a **manually authored** library. However, **CAEP-generated projects** extensively use these data structures in **generated code** — e.g. entity models use `DateOnly`, `DateTime`, `TimeOnly`, and `TimeSpan` for date/time properties, generated domain collections use `List<T>` and `Dictionary<TKey, TValue>`, and `Ref<T>` is used in generated two-way binding patterns. The schematics also generate proper constructors using `toDateOnly()`, `toTimeOnly()`, and `TimeSpan.parse()` converters. When working on a CAEP-based project, many of these imports will already be present — **do not remove or duplicate them**.
