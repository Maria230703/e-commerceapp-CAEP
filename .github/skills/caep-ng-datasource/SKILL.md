---
name: caep-ng-datasource
description: API reference for @caep/ng-datasource including BaseDatasourceDelegates, IDatasourceConfig, IBaseDatasourceDelegates, GraphQLDatasourceHelper, DATASOURCE_CONFIG, and DATASOURCE_DELEGATES tokens. Use when implementing GraphQL-backed datasources for caep-grid or other data display components.
---

# ng-datasource — GraphQL Datasource Layer

**Adapter library** that bridges `@caep/ng-ui-kit` datasource components (e.g. `caep-grid`) with a GraphQL backend. Provides `BaseDatasourceDelegates`, `IDatasourceConfig`, `IBaseDatasourceDelegates`, `GraphQLDatasourceHelper`, and the DI tokens `DATASOURCE_CONFIG` / `DATASOURCE_DELEGATES`.

**Dependencies**: `@caep/common`, `@caep/ng-graphql-client`, `@caep/ng-ui-kit`

---

## Core Concepts

A datasource is composed of three parts provided via DI:

| Part | Type | Token | Purpose |
|------|------|-------|---------|
| **Config** | `IDatasourceConfig<TDto>` | `DATASOURCE_CONFIG` | Field list, pagination, sort, service/operation metadata |
| **Delegates** | `IBaseDatasourceDelegates<TDto, TGetByIdResponse>` | `DATASOURCE_DELEGATES` | GraphQL builders and async operations |
| **Class** | `BaseDatasourceDelegates<TDto>` | — | Injectable service that wires config + delegates |

---

## Setup — Minimal Datasource

```typescript
import {
  BaseDatasourceDelegates,
  DATASOURCE_CONFIG,
  DATASOURCE_DELEGATES,
  IDatasourceConfig,
  IBaseDatasourceDelegates
} from '@caep/ng-datasource';

// 1. Define the DTO
interface EmployeeDto {
  id: string;
  name: string;
  surname: string;
  email: string;
}

// 2. Extend BaseDatasourceDelegates
export class EmployeeDatasource extends BaseDatasourceDelegates<EmployeeDto> {}

// 3. Provide config, delegates and class in the component (or module)
@Component({
  providers: [
    {
      provide: DATASOURCE_CONFIG,
      useValue: {
        id: 'b01e0c8e-aab0-520f-aecc-f9fbc82929d4',
        name: 'EmployeesDataSource',
        type: 'datasource',
        dto: 'EmployeeDTO',
        service: 'EmployeeService',
        operations: {
          search: 'searchEmployees',
          getById: 'getEmployeeById',
          save: 'saveEmployee'
        },
        fields: ['id', 'name', 'surname', 'department.name'],
        sort: [
          { field: 'name', direction: 'Ascending' },
          { field: 'surname', direction: 'Ascending' }
        ],
        pageSize: 20
      } satisfies IDatasourceConfig<EmployeeDto>
    },
    {
      provide: DATASOURCE_DELEGATES,
      useFactory: (svc: MyDelegatesService): IBaseDatasourceDelegates<EmployeeDto, EmployeeDto> => ({
        search: (query, ...fields) => svc.employee.graphQL.search(query, ...fields),
        getById: (id) => svc.employee.getByIdAsync(id),
        save: (item) => svc.employee.saveAsync(item)
      }),
      deps: [MyDelegatesService]
    },
    EmployeeDatasource
  ]
})
export class EmployeesPageComponent {
  readonly datasource = inject(EmployeeDatasource);
}
```

```html
<caep-grid [datasource]="datasource" />
```

---

## `IDatasourceConfig<TDto>`

```typescript
interface IDatasourceConfig<TDto> {
  id?: string;                                           // Unique datasource ID (UUID)
  name?: string;                                         // Display name
  type?: string;                                         // Type tag, typically 'datasource'
  description?: string;                                  // Human-readable description
  dto?: string;                                          // DTO type name (e.g. 'EmployeeDTO')
  service?: string;                                      // Service name (e.g. 'EmployeeService')
  operations?: {                                         // CRUD operation names
    save?: string;
    search?: string;
    getById?: string;
  };
  fields?: string[];                                     // Field select list — dot notation for nested fields
  sort?: DatasourceSort[];                               // Default sort order
  pageSize?: number;                                     // Default page size for pagination
  [key: string]: any;                                    // Extensible via index signature
}
```

### `fields` — dot notation for nested fields

`fields` is a flat `string[]` used as the GraphQL select list. Use dot notation for nested fields:

```typescript
fields: [
  'id',
  'name',
  'surname',
  'department.name',      // nested: department → name
  'addresses',            // entire related entity
]
```

### `DatasourceSort`

```typescript
type DatasourceSort = {
  field: string;
  direction: 'Ascending' | 'Descending';
};
```

---

## `IBaseDatasourceDelegates<TDto, TGetByIdResponse>`

```typescript
interface IBaseDatasourceDelegates<TDto extends object, TGetByIdResponse> {
  // Required: GraphQL query builder for list/search
  search: (query: string | undefined, ...fields: any[]) => IGraphQLBuilder<TDto, TDto[]>;

  // Optional: fetch a single entity by ID
  getById?: (id: string) => Promise<TGetByIdResponse>;

  // Optional: persist an entity
  save?: (item: TDto) => Promise<void>;
}
```

- `search` **must** return an `IGraphQLBuilder` from `@caep/ng-graphql-client` — do not return a plain Promise
- `search` should return the builder with `.ofType(Dto)` applied: a filter on a property decorated with `@JsonEnum` (e.g. from a grid column with `type: 'enum'`) then reaches the server as the GraphQL literal (`{status: {eq: IN_PROGRESS}}`). Without it the filter sends the value the enum carries (`{status: {eq: 1}}`), which the server rejects for an enum input
- `getById` and `save` are optional; calling them without the delegate throws `Error` at runtime

---

## `BaseDatasourceDelegates<TDto, TGetByIdResponse>`

Injectable base class. Injects `DATASOURCE_CONFIG` and `DATASOURCE_DELEGATES` automatically.

| Member | Type | Description |
|--------|------|-------------|
| `config` | `IDatasourceConfig<TDto>` | Injected config (public) |
| `search(params, fields)` | `Promise<CaepDatasourceLoadResponse<TDto>>` | Runs search via GraphQL builder |
| `getById(id)` | `Promise<TGetByIdResponse>` | Delegates to `getById` delegate |
| `save(item)` | `Promise<void>` | Delegates to `save` delegate |

`search()` internally calls `GraphQLDatasourceHelper` to build the where clause, sort object, and pagination, then awaits the GraphQL builder.

---

## `GraphQLDatasourceHelper`

Static utility class. Use it when building custom datasource implementations or adapters.

```typescript
import { GraphQLDatasourceHelper } from '@caep/ng-datasource';
import { CaepDatasourceLoadParams } from '@caep/ng-ui-kit';
```

| Method | Signature | Description |
|--------|-----------|-------------|
| `buildWhereClause` | `(params, fields) => GraphQLFilter<T> \| undefined` | Combines global query and field filters into a GraphQL `where` clause |
| `buildSortObject` | `(sortings) => object` | Converts `CaepSorting[]` into a GraphQL `sortBy` object |
| `getDefaultQueryOptions` | `() => IGraphQLQueryOptions` | Returns standard query options (e.g. `includeTotal: true`) |

### `buildWhereClause` — filter logic

- Global `params.query` → `OR` across all `fields` with `contains` operator
- `params.filters` → per-field conditions (`gte`, `lte`, `equals`, `contains`, …)
- Multiple filters on the same field → combined with `and` / `or` (taken from `filter.operator`, defaults to `and`)
- Global query + field filters → combined with top-level `and`
- Uses `params.queryFields` if set, otherwise falls back to `fields` argument

```typescript
const params: CaepDatasourceLoadParams<EmployeeDto> = {
  pageIndex: 0,
  pageSize: 10,
  query: 'john',
  filters: {
    department: { operation: 'equals', value: 'IT' }
  },
  sortings: [{ field: 'name', direction: 'asc' }]
};

const where = GraphQLDatasourceHelper.buildWhereClause(params, ['name', 'surname']);
const sort  = GraphQLDatasourceHelper.buildSortObject(params.sortings);
```

---

## DI Tokens

| Token | Type | Description |
|-------|------|-------------|
| `DATASOURCE_CONFIG` | `InjectionToken<IDatasourceConfig<any>>` | Provides config to `BaseDatasourceDelegates` |
| `DATASOURCE_DELEGATES` | `InjectionToken<IBaseDatasourceDelegates<any, any>>` | Provides delegates to `BaseDatasourceDelegates` |

Both tokens must be provided in the **same injector** as the datasource class (component-level or module-level).

---

## Rules & Patterns

- Always extend `BaseDatasourceDelegates` — do not use it directly as a type
- `DATASOURCE_CONFIG` and `DATASOURCE_DELEGATES` must be in the same `providers` array as the datasource class
- `fields` is `string[]` — use dot notation for nested fields (e.g. `'department.name'`), not nested objects
- `dto`, `service`, and `operations` are metadata used by the platform codegen — always populate them for platform-managed datasources
- The `search` delegate must return an `IGraphQLBuilder`, not a resolved promise
- `getById` and `save` throw at runtime if called without a delegate — always declare them when write operations are needed
