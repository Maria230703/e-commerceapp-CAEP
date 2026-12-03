# Tests of a .NET service

| Kind | File | Shape | `DisplayName` |
|---|---|---|---|
| Controller unit | `UnitTests/Controllers/<Controller>Tests.cs` | override each abstract `<Operation>_Test()` | `controller:<Controller>::<operation>` |
| Integration | `IntegrationTests/Controllers/<Controller>Tests.cs` | one test per scenario | `integration:<Controller>::<operation>` |
| Service unit | `UnitTests/Services/<Name>ServiceTests.cs` | one test per scenario of each method | `service:<Name>Service::<method>` |

- **Controller unit**: the generated base class `<Controller>BaseTests` declares one abstract
  `<Operation>_Test()` per operation; the concrete class overrides each, outside the inject
  zones, with the services mocked. A new operation shows as CS0534 on the concrete class.
- **Integration**: the class derives from `ControllerTestFixture<TController>`, whose
  `HttpClient` is already based on the controller's route: call relative routes.
- **Service unit**: the file is yours, created for every service whose methods you implement,
  with its repositories and the mapper mocked.
- Hub tests: the caip-integrations skill. Authentication in tests: the caip-auth skill.
- Run a test project with `node .caep/scripts/caip-build.cjs test <test project>` (some of its tests:
  `--filter DisplayName~<text>`; never `dotnet test` directly), and build with
  `... server <project or folder>` or `... client`: each prints the verdict and the first errors
  or failed tests, never the whole console.
