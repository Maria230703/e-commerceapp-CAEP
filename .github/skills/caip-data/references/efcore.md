# Repositories on EF Core

Namespace `CodeArchitects.Platform.Data.EntityFrameworkCore`.

## Files

In `split` generation mode a service spans several projects (`…Domain`, `…Infrastructure`, the
host); in `default` mode the same folders sit in the single service project.

| File | Strategy | Your code |
|---|---|---|
| `Domain/Model/<Entity>.cs` | Inject | extra domain members |
| `Domain/Model/EntityBase.cs` | NoOverwrite | members common to every entity |
| `Domain/Repositories/I<Entity>Repository.cs` | Inject | custom method signatures |
| `Infrastructure/Repositories/<Entity>Repository.cs` | Inject | method bodies, overrides |
| `Infrastructure/Data/<Service>DataContext.cs` | Inject | `OnModelCreating` configuration (indexes, delete behaviour, column types) |

In the data context the `DbSet`s (`--inject:DBSET--`) and the `Migrate()` body
(`--inject:MIGRATE--`) are generated.

## Base class members

```csharp
public class EFCoreRepository<TEntity, TKey> : Repository<TEntity, TKey>
{
  protected IDataContext Context { get; }     // generic CRUD for any entity type
  protected DbContext DbContext { get; }      // the application DbContext
  protected DbSet<TEntity> Entities { get; }  // this repository's entity set
}

// Typed context, no cast needed:
public class EFCoreRepository<TDbContext, TEntity, TKey> : EFCoreRepository<TEntity, TKey>
{
  public EFCoreRepository(IDataContext<TDbContext> context) : base(context) { }
  protected new TDbContext DbContext { get; }
}
```

Use `Entities` for queries on the repository's own entity, `DbContext` for another set or the
change tracker, `Context` for the CRUD of another entity type without injecting its repository
(a repository that owns a whole aggregate).

## Custom methods

In the generated interface and class, the opening `CLASS_DEFINITION_1` marker sits above the
declaration and its closing twin is the first line inside the body; the `CLASS_DEFINITION_2`
pair closes the body. Your members go between the two pairs:

```csharp
// --inject:CLASS_DEFINITION_1--
public interface IProductRepository : IRepository<Product, Guid>
{
  // --inject:CLASS_DEFINITION_1--
  Task<IReadOnlyList<Product>> GetTopSellingAsync(int count, CancellationToken cancellationToken = default);

  // --inject:CLASS_DEFINITION_2--
}
```

```csharp
public class ProductRepository : EFCoreRepository<WarehouseDataContext, Product, Guid>, IProductRepository
{
  // --inject:CLASS_DEFINITION_1--
  public ProductRepository(IDataContext<WarehouseDataContext> context) : base(context) { }

  public async Task<IReadOnlyList<Product>> GetTopSellingAsync(int count, CancellationToken cancellationToken = default)
    => await Entities.AsNoTracking().OrderByDescending(p => p.SaleCount).Take(count).ToListAsync(cancellationToken);

  // --inject:CLASS_DEFINITION_2--
}
```

Never use `AsNoTracking()` on entities that go back to `UpdateAsync`: the update becomes a
silent no-op.

Overriding a base method:

```csharp
public override async Task UpdateAsync(Product entity, CancellationToken cancellationToken = default)
{
  entity.UpdatedAt = DateTime.UtcNow;
  await base.UpdateAsync(entity, cancellationToken);
}
```

## Includes

The plain `FindAsync(id)` loads no navigations. The second overload takes an
`IncludeAction<TEntity>` (`void (IIncluder<TEntity> includer)`), with lambda or string paths.
Both types are in `CodeArchitects.Platform.Data.Navigation` (the repository interfaces are in
`CodeArchitects.Platform.Data`): a file that names them, a test mocking `FindAsync` included,
needs `using CodeArchitects.Platform.Data.Navigation;`.

```csharp
Cart cart = await repo.FindAsync(id, i => i.Include(c => c.Products));   // or i.Include("Products.Category")
```

## Wiring

Generated in the `--inject:DATA--` zone of `App.cs`:

```csharp
builder.Services.AddScoped<IProductRepository, ProductRepository>();
builder.Services.AddData<WarehouseDataContext>(options => options.UseSeed<WarehouseDataSeed>());
builder.Services.AddDbContext<WarehouseDataContext>(opt => opt.UseSqlServer(
  Environment.GetEnvironmentVariable("ConnectionStrings__DefaultConnection")
    ?? builder.Configuration["ConnectionString"],
  db => db.EnableRetryOnFailure(5, TimeSpan.FromSeconds(30), null)));
```

A repository that cannot resolve `IDataContext` at runtime means `AddData` is missing or its
`DbContext` type argument is wrong. Extra registrations go after the closing marker. Connection
string precedence: [migrations.md](migrations.md).

## Mapped repositories

When the model declares `useMappedRepository` (table shape differs from the domain shape), the
repository derives from `EFCoreMappedRepository<TTable, TEntity, TKey>` and implements both
directions:

```csharp
protected override ProductTable EntityToTable(Product entity) => /* ... */;
protected override Product TableToEntity(ProductTable table) => /* ... */;
```

Mapping by hand or through an injected `IMapper` are both fine. The include overload of
`FindAsync` throws `NotSupportedException` on a mapped repository: override it when a feature
needs it.

## Schema

`Migrate()` applies migrations at startup; creating them is yours: [migrations.md](migrations.md).
Cascade delete is a schema setting (delete behaviour in `OnModelCreating`), not repository code.
