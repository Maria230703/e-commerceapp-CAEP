/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template integration-test/integration-test-fixture.ejs */
// @c4-id: 5bda9bff-28ed-a89d-8759-2d99f6f45fef (service)
// --inject:using--
using EShop.Store.Orders.Infrastructure.Data;
using CodeArchitects.Platform.Data.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
// --inject:using--
using Dapr.Client;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Moq;
using System;

namespace EShop.Store.Orders.IntegrationTests
{
  public class IntegrationTestFixture : IDisposable
  {
    private bool _isDisposed;

    protected IntegrationTestFixture()
    {
      DaprClientMock = new Mock<DaprClient>(behavior : MockBehavior.Loose);

      WebApplicationFactory<Program> appFactory = new WebApplicationFactory<Program>()
        .WithWebHostBuilder(builder => ConfigureWebHostBuilder(builder));

      // --inject:databaseConfiguration--
      using(IServiceScope scope = appFactory.Services.CreateScope())
      {
        IServiceProvider services = scope.ServiceProvider;
        OrdersDataContext context = services.GetRequiredService<OrdersDataContext>();
        context.Database.EnsureDeleted();
        context.Database.EnsureCreated();
        context.Seed();
      }

      Server = appFactory.Server;
      Services = appFactory.Services;
      // --inject:databaseConfiguration--
    }
    protected Mock<DaprClient> DaprClientMock { get; }
    protected TestServer Server { get; }
    protected IServiceProvider Services { get; }

    protected virtual void ConfigureServices(IServiceCollection services)
    {
      // --inject:dataContextConfiguration--
      services.RemoveAll(typeof(DbContextOptions<OrdersDataContext>));
      services.RemoveAll(typeof(IDbContextOptionsConfiguration<OrdersDataContext>));
      string databaseName = "orders_db_" + Guid.NewGuid().ToString("N");
      services.AddDbContext<OrdersDataContext>(opt => opt.UseInMemoryDatabase(databaseName));
      // --inject:dataContextConfiguration--
      services.RemoveAll(typeof(DaprClient));
      services.AddSingleton(DaprClientMock.Object);
    }

    protected virtual IWebHostBuilder ConfigureWebHostBuilder(IWebHostBuilder builder)
    {
      return builder.ConfigureServices(ConfigureServices);
    }

    protected virtual void Dispose(bool disposing)
    {
      if (_isDisposed) return;

      if (disposing)
      {
        Server.Dispose();
      }

      _isDisposed = true;
    }

    public void Dispose()
    {
      Dispose(disposing : true);
      GC.SuppressFinalize(this);
    }
  }
}
/* #end-template integration-test/integration-test-fixture.ejs */
