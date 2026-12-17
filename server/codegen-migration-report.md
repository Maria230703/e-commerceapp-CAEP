# Codegen migration report

2 finding(s) were collected while re-applying custom code during the last generation run.
These are heuristic warnings: review each entry, fix the custom code where needed, then delete this file.

## Shop.AppHost/Program.cs

- Orphaned zone `postgresParameters` (content preserved below). Hint: move the preserved content below into a custom zone that still exists in 'Shop.AppHost/Program.cs', or discard it.

  ```
  // <custom:postgresParameters>
  // </custom:postgresParameters>
  ```
- Orphaned zone `postgres` (content preserved below). Hint: move the preserved content below into a custom zone that still exists in 'Shop.AppHost/Program.cs', or discard it.

  ```
  // <custom:postgres>
    // </custom:postgres>
  ```
