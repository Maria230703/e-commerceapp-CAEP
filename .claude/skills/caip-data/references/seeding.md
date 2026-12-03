# Seed data

`Infrastructure/Data/<Service>DataSeed.cs` (NoOverwrite) overrides `Seed(ISeeder seeder)`, with
the same contract on every ORM. `Migrate()` runs it on every startup, once the schema exists:
on EF Core after the migrations, on Dapper after your migrator
([migrations.md](migrations.md)).

The whole API, in `CodeArchitects.Platform.Data` (package `CodeArchitects.Platform.Data`):

```csharp
public abstract class DataSeed { public abstract void Seed(ISeeder seeder); }
public interface ISeeder { void Seed<TEntity>(IEnumerable<TEntity> entities) where TEntity : class; }
// extension in SeederExtensions:
public static void Seed<TEntity>(this ISeeder seeder, params TEntity[] entities) where TEntity : class;
```

How the platform applies it (`CodeArchitects.Platform.Data`, every ORM):

- **Once per entity type.** `seeder.Seed(...)` adds the rows of a type only when its table is
  empty; otherwise the call does nothing. A row added to the seed of a type that already holds
  data never reaches an existing database: it needs a migration or a fresh database
  ([migrations.md](migrations.md)).
- **One save at the end.** Every `Seed` call is collected and saved after `Seed()` returns, in
  one transaction: a failure leaves no partial seed.
- **Graphs.** Entities reachable through a navigation are inserted with the entity that
  references them. When the referenced type may already hold rows, set the foreign key
  (`ArtistId = …`) instead of the navigation, or the save inserts a duplicate. On Dapper, an
  entity that references its own type (a tree) cannot be seeded: the seeder throws.

- **Fixed GUIDs**, never `Guid.NewGuid()`: random ids add duplicate rows on every start. Make
  them recognisable: `11111111-1111-1111-1111-111111111111`, `22222222-…` for entities without
  foreign keys, `aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa`, `bbbbbbbb-…` for the entities that
  reference them.
- **Dependency order**: entities without foreign keys first, then their dependents, and the
  `seeder.Seed(...)` calls in the same order.
- **Navigations inline**: set navigations in the object initializer, referencing the variables
  declared earlier.
- **Data only**: no services, repositories or mapping. Use the generated enum types
  (`Role.Admin`), never raw ints.
- **Minimal**: only the records the linked scenarios need, typically 3 to 5 per entity. With
  nothing to seed, leave `Seed()` empty.

```csharp
public override void Seed(ISeeder seeder)
{
  var books = new Category { Id = Guid.Parse("11111111-1111-1111-1111-111111111111"), Name = "Books" };
  seeder.Seed(books);

  var novel = new Product
  {
    Id = Guid.Parse("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"),
    Name = "Novel",
    Status = ProductStatus.Active,
    Category = books,
  };
  seeder.Seed(novel);
}
```

## Testing a seed

A unit test calls `Seed()` with a recording seeder and asserts on what it received; it needs no
database and no change to the seed class (no extra `Build()` method for the test's sake):

```csharp
private sealed class RecordingSeeder : ISeeder
{
  public List<object> Seeded { get; } = new();
  public void Seed<TEntity>(IEnumerable<TEntity> entities) where TEntity : class => Seeded.AddRange(entities);
}

var seeder = new RecordingSeeder();
new MasterDataDataSeed().Seed(seeder);
seeder.Seeded.OfType<Song>().Should().OnlyContain(s => s.ArtistId != Guid.Empty);
```

That the rows reach the database is proven by an integration test or by the running service,
not by the unit test.
