/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template net6/app.ejs */
// @c4-id: b137290f-5344-d1c4-33e8-00889978ecd0 (service)
// --inject:USING--
using EShop.Store.Catalog.Domain.Repositories;
using EShop.Store.Catalog.Infrastructure.Repositories;
using EShop.Store.Catalog.Infrastructure.Data;
using CodeArchitects.Platform.Data.EntityFrameworkCore;
using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.OpenApi.Models;
using Newtonsoft.Json.Serialization;
using Microsoft.AspNetCore.OpenApi;
using Mapster;
using MapsterMapper;
using CodeArchitects.Platform.Data.Mapster;
using Microsoft.Extensions.Hosting;
// --inject:USING--
using System;

namespace EShop.Store.Catalog;

public static class App
{
  // --inject:CAEPSERVICES--
  public static WebApplicationBuilder AddCaepServices(this WebApplicationBuilder builder)
  {
    return builder
      .AddDbContext()
      .AddData()
      .AddSwaggerDoc()
      .AddGraphQL()
      .AddOpenTelemetry();
  }
  // --inject:CAEPSERVICES--
  public static WebApplicationBuilder AddMapster(this WebApplicationBuilder builder)
  {
    var config = TypeAdapterConfig.GlobalSettings;
    config.Scan(typeof(App).Assembly, typeof(MapsterTracking).Assembly);
    builder.Services.AddSingleton(config);
    builder.Services.AddScoped<MapsterMapper.IMapper, ServiceMapper>();
    return builder;
  }

  public static WebApplicationBuilder AddControllers(this WebApplicationBuilder builder)
  {
    builder.Services.AddControllers().AddDapr().AddNewtonsoftJson(options =>
    {
      options.SerializerSettings.DateFormatString = "yyyy-MM-ddTHH:mm:ss.FFFZ";
      options.SerializerSettings.ContractResolver = new CamelCasePropertyNamesContractResolver();
      options.SerializerSettings.NullValueHandling = Newtonsoft.Json.NullValueHandling.Ignore;
      options.SerializerSettings.TypeNameHandling = Newtonsoft.Json.TypeNameHandling.Objects;
    });

    // --inject:FLUENT_VALIDATION--
    // --inject:FLUENT_VALIDATION--
    // --inject:VERSIONING--
    // --inject:VERSIONING--
    return builder;
  }

  public static WebApplicationBuilder AddCors(this WebApplicationBuilder builder)
  {
    var corsPolicyUris = builder.Configuration.GetValue<string>("CorsPolicyUris")!.Split(",");
    builder.Services.AddCors(o => o.AddPolicy("CorsPolicy", builder =>
    {
      builder.AllowAnyMethod().AllowAnyHeader().AllowCredentials().WithOrigins(corsPolicyUris);
    }));
    return builder;
  }

  // --inject:DAPR--
  public static WebApplicationBuilder AddDaprInfrastructure(this WebApplicationBuilder builder)
  {
    builder.Services.AddDaprInfrastructure(cfg => cfg.SetConfiguration(builder.Configuration));
    return builder;
  }
  // --inject:DAPR--
  // --inject:DB_CONTEXT--
  public static WebApplicationBuilder AddDbContext(this WebApplicationBuilder builder)
  {
    builder.Services.AddDbContext<CatalogDataContext>(opt => opt.UseSqlServer(
    Environment.GetEnvironmentVariable("ConnectionStrings__DefaultConnection") ??
    builder.Configuration["ConnectionString"], dbOptions => dbOptions.EnableRetryOnFailure(
    maxRetryCount : 5, maxRetryDelay : TimeSpan.FromSeconds(30), errorNumbersToAdd : null)));
    return builder;
  }
  // --inject:DB_CONTEXT--
  // --inject:MIGRATE--
  public static void Migrate(this WebApplication app)
  {
    using(IServiceScope scope = app.Services.CreateScope())
    {
      IServiceProvider services = scope.ServiceProvider;

      CatalogDataContext context = services.GetRequiredService<CatalogDataContext>();
      if (context.Database.IsRelational()) context.Database.Migrate();
      context.Seed();
    }
  }
  // --inject:MIGRATE--
  public static WebApplicationBuilder AddData(this WebApplicationBuilder builder)
  {
    // --inject:DATA--
    builder.Services.AddScoped<Application.Abstractions.Services.IProductService, Application.Services.ProductService>();

    builder.Services.AddScoped<IProductRepository, ProductRepository>();

    builder.Services.AddData<CatalogDataContext>(options => options.UseSeed<CatalogDataSeed>());
    // --inject:DATA--
    return builder;
  }

  public static WebApplicationBuilder AddGraphQL(this WebApplicationBuilder builder)
  {
    // --inject:GRAPHQL--
    // --inject:GRAPHQL--
    return builder;
  }

  public static WebApplicationBuilder AddOpenTelemetry(this WebApplicationBuilder builder)
  {
    // --inject:OPEN_TELEMETRY--
    // --inject:OPEN_TELEMETRY--
    return builder;
  }

  public static WebApplicationBuilder AddSignalR(this WebApplicationBuilder builder)
  {
    builder.Services.AddSignalR().AddNewtonsoftJsonProtocol(options =>
    {
      options.PayloadSerializerSettings.DateFormatString = "yyyy-MM-ddTHH:mm:ss.FFFZ";
      options.PayloadSerializerSettings.ContractResolver = new CamelCasePropertyNamesContractResolver();
      options.PayloadSerializerSettings.NullValueHandling = Newtonsoft.Json.NullValueHandling.Ignore;
      options.PayloadSerializerSettings.TypeNameHandling = Newtonsoft.Json.TypeNameHandling.Objects;
    }).AddHubs(typeof(App).Assembly);

    return builder;
  }

  public static WebApplicationBuilder AddSwaggerDoc(this WebApplicationBuilder builder)
  {
    // --inject:SWAGGER_DOC--
    builder.Services.AddSwaggerGen(c =>
    {
      c.SwaggerDoc("v1", new OpenApiInfo
      {
        Title = "EShop.Store.Catalog", Version = "v1"
      });
      c.CustomSchemaIds(type => type.FullName);
    });
    // --inject:SWAGGER_DOC--
    return builder;
  }

  // --inject:SECRETS--
  // --inject:SECRETS--
  // --inject:IDENTITY_PROFILE--
  // --inject:IDENTITY_PROFILE--
  // --inject:AUTHENTICATION--
  // --inject:AUTHENTICATION--
}

/* #end-template net6/app.ejs */
