# Schema, migrations and connection strings

Codegen generates entities, the data context and repositories; it never changes the schema.
Every model change that reaches an entity leaves a silent gap until a migration closes it, and on
a fresh checkout the database itself may not exist.

Exception: entities with `entityType: table` map an existing external database. They need no
migration; that database's connection string is configured by hand.

## Recognising a schema gap

- the entity has a member that the newest migration and `<Service>DataContextModelSnapshot.cs`
  do not mention;
- `dotnet ef migrations has-pending-model-changes` answers yes;
- an integration test is red while its unit twin is green: unit tests never reach a database;
- the service refuses to start with `PendingModelChangesWarning`;
- `Invalid object name` / `relation "x" does not exist` (table missing), `Invalid column name`
  (entity or model configuration and table disagree).

Such a red is not a code defect. Say what the entity has, what the schema has, and which
migration closes the difference; the migration applied is what turns it green, not edits to
the C# code.

## EF Core

Applying is automatic: the generated `Migrate()` calls `Database.Migrate()` and then seeds.
It also creates the database when the login is allowed to. Creating a migration is yours, always
through the build script, which works while the application runs:

```bash
node .caep/scripts/caip-build.cjs migrate <service folder or project> <Name>
```

- It adds a migration only when the model has changes no migration holds, finds the DbContext
  and host projects by itself, and proves afterwards that no change is left.
- Multiple database providers: an `appsettings` `Provider` key selects among named
  `ConnectionStrings`, and in split mode each provider has its own migrations project
  `{Prefix}.{Solution}.Data.{Solution}_{provider}`: run it on each of those projects.

## Dapper (ADO.NET)

The provider has no migration mechanism and does not create the database; the generated
`Migrate()` only seeds. Every Dapper service uses the same pattern:

- `Infrastructure/Data/Migrations/` holds numbered scripts (`0001_CreateCustomerTable.sql`,
  `0002_AddCustomerEmail.sql`; zero-padded, because the order is ordinal) and a hand-written
  static `SqlMigrator` (not generated, yours).
- The scripts are embedded resources. The csproj is NoOverwrite:

  ```xml
  <ItemGroup>
    <EmbeddedResource Include="Infrastructure\Data\Migrations\*.sql"/>
  </ItemGroup>
  ```

- `SqlMigrator.Apply(connectionString)` creates `[dbo].[__SchemaMigrationsHistory]`
  (`MigrationId NVARCHAR(150)` primary key, `AppliedAtUtc DATETIME2`) when missing, reads the
  applied ids, then runs every embedded script not yet recorded, in ordinal order, each in one
  transaction together with its history row, so a failed script is never recorded and a re-run
  retries it. The id is the resource name without the migrator's namespace prefix
  (`0001_CreateCustomerTable.sql`).
- An applied script is immutable: corrections go in a new script. Guard DDL
  (`IF OBJECT_ID(N'[dbo].[Customer]', N'U') IS NULL CREATE TABLE …`) so a partially migrated
  database recovers. Column names follow the model configuration.
- Startup, outside every inject zone (the generated `Migrate()` sits in one):

  ```csharp
  if (app.Environment.IsDevelopment()) EnsureDatabaseExists(connectionString);
  SqlMigrator.Apply(connectionString);   // schema
  app.Migrate();                         // generated: seed
  ```

  `EnsureDatabaseExists` connects to `master` (PostgreSQL: `postgres`) and creates the database
  named by the connection string's catalog when missing; it tolerates SQL Server error 1801 or
  PostgreSQL `42P04` when replicas start together. Development only: elsewhere the database is
  provisioned by the infrastructure.

A service can hold the migrator and the scripts without anything calling them. Search for the
call site before trusting that the schema is managed; wiring it is part of the fix. Prefer this
pattern over DbUp or FluentMigrator, for consistency across services.

## Connection strings

Generated services read `ConnectionStrings__DefaultConnection` from the environment first (set
by docker-compose, Aspire or the deployment), then the flat `ConnectionString` key of
`appsettings.Development.json`; multi-database services read the `Provider` key and the named
`ConnectionStrings`. Consequences:

- while the environment variable is set, an edit to appsettings has no effect: change it where it
  is defined (compose file, launch profile);
- in development the services read `appsettings.Development.json`, not `appsettings.json`;
- the port in the generated string is the host side of the compose port mapping; inside a
  container the host is the compose service name, not `127.0.0.1`.

`appsettings*.json`, `docker-compose*.yml` and `Properties/launchSettings.json` are generated:
read their headers before editing.

## Verifying a schema change

1. Start the service and read the startup log: `Migrate()` and migrator failures surface there.
2. Query the database for the new object.
3. Dapper: `__SchemaMigrationsHistory` holds the new script id.
4. One read and one write through the repository: a table mapped to the wrong column names fails
   only there.
