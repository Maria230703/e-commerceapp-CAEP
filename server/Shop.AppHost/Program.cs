/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template aspire/program.ejs */
// @c4-id: bcc50801-8201-7073-1328-3e13d11cc0c3 (nexus)
using Aspire.Hosting;
using System.IO;
// <custom:using>
// </custom:using>
var builder = DistributedApplication.CreateBuilder(args);
// <custom:builder>
// </custom:builder>
// <custom:postgresParameters>
// </custom:postgresParameters>
var postgresPassword = builder.AddParameter("postgres-password", "postgres", secret : true);
var postgres = builder.AddPostgres("postgres", password : postgresPassword, port : 5432)
  // <custom:postgres>
  // </custom:postgres>
  .WithDataVolume();
var npmrcSecret = builder.AddParameter("npmrc", () => File.ReadAllText(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile), ".npmrc")), secret : true);

var nexus = builder.AddDockerfile("nexus", GetFullPath("../Nexus"))
  .WithBuildSecret("npmrc", npmrcSecret)
  // <custom:nexus>
  // </custom:nexus>
  .WithEnvironment("CAEP_NEXUS_DATA_FOLDER", "client/forms")
  .WithEnvironment("CAEP_NEXUS_BACKUP_STRATEGY", "count")
  .WithEnvironment("CAEP_NEXUS_BACKUP_RETENTION", "1")
  .WithHttpEndpoint(port : 3000, targetPort : 3000, name : "http")
  .WithBindMount(Path.Combine("..", "..", "client", "forms"), "/app/client/forms");

var catalogDatabase = postgres.AddDatabase("store-catalog-db", "catalog_db");
var catalog = builder.AddProject<Projects.EShop_Store_Catalog>("store-catalog", "http").WithReference(postgres).WaitFor(catalogDatabase)
// <custom:Catalog>
// </custom:Catalog>
;
var ordersDatabase = postgres.AddDatabase("store-orders-db", "orders_db");
var orders = builder.AddProject<Projects.EShop_Store_Orders>("store-orders", "http").WithReference(postgres).WaitFor(ordersDatabase)
// <custom:Orders>
// </custom:Orders>
;

// Configure service to service invocation
orders = orders.WithReference(catalog).WaitFor(catalog);

var gatewayApiGateway = builder.AddContainer("apigateway-gateway", "envoyproxy/envoy:v1.14.2")
  // <custom:envoyGatewayApiGateway>
  // </custom:envoyGatewayApiGateway>
  .WithBindMount(GetFullPath("../Envoy/api-gateway-envoy.yaml"), "/etc/envoy/envoy.yaml")
  .WithHttpEndpoint(port : 10000, targetPort : 10000, name : "http")
  .WaitFor(nexus);

var clientSpa = builder.AddExecutable("client-spa", "npm", GetFullPath("../../client"), "run", "start")
  .WithHttpEndpoint(port : 4200, targetPort : 4200, name : "http", isProxied : false);

var swagger = builder.AddContainer("swagger-aggregator", "swaggerapi/swagger-ui")
  .WithHttpEndpoint(port : 20000, targetPort : 8080, name : "http")
  .WithEnvironment("CONFIG_URL", "./swagger-config.json")
  .WithBindMount(GetFullPath("../Swagger/swagger-config.json"), "/usr/share/nginx/html/swagger-config.json");

// <custom:services>
// </custom:services>
builder.Build().Run();

static string GetFullPath(string relativePath) => Path.GetFullPath(Path.Combine(Projects.Shop_AppHost.ProjectPath, relativePath));