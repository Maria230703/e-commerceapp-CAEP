---
name: caep-reflection
description: "API reference for @caep/reflection: JsonObject, JsonProperty, JsonIgnore, Sealed and Enumerable decorators, Serializer with convertTo and convertFrom, Activator and Type. Use when implementing JSON serialization, deserialization or custom type transformations."
---

# reflection

## Decorators

**Package**: `@caep/reflection`
**Dependencies**: `reflect-metadata ~0.2.2`, `@caep/data-structures`
**No Angular dependency** — pure TypeScript reflection/serialization framework.

### Decorators

#### `@JsonObject()` — Class Decorator

Marks a class as serializable. Registers it in the type cache for deserialization.

```typescript
import { JsonObject, getJsonObject } from '@caep/reflection';

@JsonObject({
  name: 'MyNamespace.Person',        // fully-qualified type name (required for deserialization)
  canSerialize: true,                 // or (obj) => boolean predicate
  onSerializing: (obj) => {},         // before serialize callback
  onSerialized: (obj) => {},          // after serialize callback
  onDeserializing: (obj) => {},       // before deserialize callback
  onDeserialized: (obj) => {},        // after deserialize callback
  transformations: [],                // ITransformation[] for field renaming/conversion
  convertTo: (source) => target,      // whole-object serialization transform
  convertFrom: (target) => source,    // whole-object deserialization transform
  extends: ParentClass,               // explicit metadata inheritance
  debug: false                        // break in decorator for debugging
})
class Person { ... }

// Retrieve metadata at runtime
getJsonObject<Person>(Person, inherit?: boolean): IJsonObjectArgs<Person> | null;
```

#### `@JsonProperty()` — Property Decorator

Configures serialization for individual properties. Supports field renaming and value transformation.

```typescript
import { JsonProperty, getJsonProperty } from '@caep/reflection';

class Person {
  @JsonProperty({
    canSerialize: true,
    transformation: {
      name: 'FirstName',            // serialized field name
      originalName: 'firstName',    // deserialized property name (auto-set)
      convertTo: (v) => v.toUpperCase(),      // serialize transform
      convertFrom: (v) => v.toLowerCase(),    // deserialize transform
    }
  })
  public firstName: string = '';
}

// Retrieve property metadata
getJsonProperty<T>(target, key, inherit?): IJsonPropertyArgs<T> | null;
```

#### `@JsonIgnore()` — Property Decorator

Shorthand for `@JsonProperty({ canSerialize: false })`.

```typescript
import { JsonIgnore } from '@caep/reflection';

class User {
  @JsonIgnore()
  public password: string = '';
}
```

#### `@Sealed` — Class Decorator

Prevents class extensions via `Object.seal()`.

```typescript
import { Sealed } from '@caep/reflection';

@Sealed
class ImmutableConfig { ... }
```

#### `@Reserved` — Property Decorator

Marks a property as reserved (excluded from serialization).

```typescript
import { Reserved, isReserved } from '@caep/reflection';

class Entity {
  @Reserved
  private _internalCache: Map<string, any>;
}

isReserved('_internalCache');  // true
isReserved(entity, '_internalCache');  // true
```

#### `@Enumerable()` — Property Decorator

Controls `enumerable` on a property descriptor.

```typescript
import { Enumerable } from '@caep/reflection';

class Model {
  @Enumerable(false)
  public get computed() { ... }
}
```

#### `@JsonEnum()` — Property Decorator

Declares that a property holds a member of an enum. Sugar over
`@JsonProperty({ transformation })` — the serializer itself is untouched.

Without it the serializer is driven by `$type` and knows nothing about enums, so a GraphQL
response leaves `"IN_PROGRESS"` inside a property typed `TicketStatus`: the type says one thing,
the value holds another, and every comparison with `TicketStatus.InProgress` fails without an
error.

```typescript
import { JsonEnum } from '@caep/reflection';

export class Ticket extends BaseEntity {
  @Enumerable()
  @JsonEnum(TicketStatusEnum)
  public get status(): TicketStatus { return this.getProperty('status'); }
  public set status(value: TicketStatus) { this.setProperty('status', value); }
}
```

With that line, `2` from REST and `"CLOSED"` from GraphQL both land on `TicketStatus.Closed`.
Serialization is unchanged: REST keeps the integer. A member the descriptor does not know is
left through rather than zeroed, so an enum extended server side does not make data vanish on an
older client — `isDefined` still reports it as outside the set, so validation catches it.

`getJsonEnum(target, propertyName)` returns the descriptor declared on a property, walking the
prototype chain. The GraphQL query builder uses it to resolve a filter field to its enum.

## Serializer & Type System

### Serializer

Full-featured JSON serializer/deserializer with circular reference handling, type preservation, and decorator-driven transformations.

```typescript
import { Serializer, SerializerOptions } from '@caep/reflection';

type SerializerOptions = {
  typeRemapper?: { [source: string]: string };  // remap type names during deserialization
  replacer?: any;                               // JSON.stringify replacer
  serializeObservables?: boolean;
  serializeFunctions?: boolean;
  disableMetadata?: boolean;                    // skip decorator metadata
};

class Serializer {
  static useDateOnly: boolean;           // auto-convert yyyy-mm-dd to DateOnly (default: true)
  static get isSerializing(): boolean;   // true during serialization
  static get isDeserializing(): boolean; // true during deserialization
  static getType(o: object): string | null;

  constructor(options?: SerializerOptions);
  serialize<T>(value: T): any;           // object → JSON-ready structure
  deserialize<T>(source: string, options?: { preserveTypeMetadataOnFailure?: boolean }): T;     // JSON string → typed object
}
```

**Key features:**
- Handles `$id`/`$ref` circular reference patterns (.NET-style)
- Auto-parses ISO dates → `Date`, yyyy-mm-dd → `DateOnly`
- Supports `Map`, `Set`, `Uint8Array` (base64), functions
- Respects `@JsonObject` metadata for type instantiation and lifecycle callbacks
- Respects `@JsonProperty` metadata for field renaming and value transformations

### Type System

```typescript
import { Type, Activator, ActivatorException } from '@caep/reflection';

class Type {
  static typesCache: Map<any, any>;      // bidirectional name↔constructor cache
  static namespaces: Set<string>;        // registered namespaces
  static cacheType(key: string, obj: any): void;  // register a type
  static cacheTypes(namespace: string, root?: any): void;  // register all types in namespace
  static getClassName(target: any): string;  // extract class name
  static getName(obj: any): string | null;   // get registered name for instance
}

class Activator {
  static prototypes: Map<string, any>;  // prototype cache
  static createInstance<T>(name: string, failIfNotFound?: boolean): T;  // instantiate by type name
}

class ActivatorException {
  constructor(public message: string);
}
```

## Models, Utilities & Imports

### Models & Interfaces

| Type | Description |
|------|-------------|
| `IJsonObjectArgs<T, TTarget>` | Config for `@JsonObject()` — name, canSerialize, lifecycle hooks, transformations |
| `IJsonPropertyArgs<T, TTarget>` | Config for `@JsonProperty()` — canSerialize, transformation |
| `ITransformation<TSource, TTarget>` | Field rename/convert mapping (name, originalName, convertTo, convertFrom, namespace) |
| `CanSerializePredicate<T>` | `(object?: T) => boolean` |
| `SerializerOptions` | Serializer constructor options |
| `IMetadataArgs` | Base metadata with `extends` for inheritance chain |
| `IMetadataOptions` | Options for metadata reading (inheritParentMetadata, debug) |
| `ISerializingCompanion` | Interface for onSerializing/onSerialized lifecycle |
| `ISerializableArgsCacheData` | Internal cache structure for decorator metadata |
| `FieldContainer<T>` | Simple name+value pair used in convert utilities |
| `defineMetadataRetval` | Return type of decorator factories |

### Utilities

```typescript
import { MetadataHelpers, evaluate, isFunction, convertTo, convertFrom } from '@caep/reflection';

// Metadata helpers (reflect-metadata wrapper with caching & inheritance)
class MetadataHelpers {
  static getMetadata<T>(key, target, targetKey?, options?): T | null;
  static defineMetadata(key, args, callback): defineMetadataRetval;
  static clone(item: any): any;  // deep clone
}

// JS evaluation
evaluate(value: string): any;      // Function('return ...')() wrapper
isFunction(obj: unknown): boolean;

// Serialization conversion helpers
convertTo<S, T>(transformation, value: S): FieldContainer<T | S>;
convertFrom<S, T>(transformation, value: T): FieldContainer<T | S>;
```

### Quick Import Cheat Sheet

```typescript
// Decorators
import { JsonObject, getJsonObject, JsonProperty, getJsonProperty, JsonIgnore } from '@caep/reflection';
import { Sealed, Reserved, isReserved, Enumerable } from '@caep/reflection';

// Serializer
import { Serializer, SerializerOptions } from '@caep/reflection';

// Type System
import { Type, Activator, ActivatorException } from '@caep/reflection';

// Models
import { IJsonObjectArgs, IJsonPropertyArgs, ITransformation } from '@caep/reflection';
import { CanSerializePredicate, IMetadataArgs, IMetadataOptions } from '@caep/reflection';
import { ISerializingCompanion, FieldContainer, defineMetadataRetval } from '@caep/reflection';

// Utilities
import { MetadataHelpers, evaluate, isFunction } from '@caep/reflection';
import { convertTo, convertFrom } from '@caep/reflection';
```

> **Code Generation Note**: `@caep/reflection` is a **manually authored** library. However, **CAEP-generated projects** make **heavy use** of this library in generated entity code — the schematics generate `@JsonObject({ name: 'Namespace.ClassName' })` on every entity class, `@JsonProperty()` with transformations on properties that require rename or type conversion (e.g. between .NET and TypeScript types), and `@JsonIgnore()` on computed/transient properties. The `Serializer` class is used in generated services for API communication. `Type.cacheTypes()` calls are generated in app bootstrap code. When working on a CAEP-based project, **do not remove** these decorators or change the `name` parameter — they are critical for server-side serialization compatibility.
