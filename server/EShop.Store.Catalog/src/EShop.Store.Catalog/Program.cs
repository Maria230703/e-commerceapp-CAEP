/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template net6/program.ejs */
// @c4-id: b137290f-5344-d1c4-33e8-00889978ecd0 (service)
// --inject:USING--
using EShop.Store.Catalog;
using CodeArchitects.Platform.Application.SignalR;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Hosting;
// --inject:USING--
using System;

WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder
  .AddCaepServices()
  .AddMapster()
  .AddControllers()
  .AddCors()
  .AddDaprInfrastructure()
  .AddSignalR();

var app = builder.Build();

app.UseHttpsRedirection();

app.UseCors("CorsPolicy");

if (builder.Environment.IsDevelopment())
{
  app.UseDeveloperExceptionPage();
  app.UseSwagger();
  // --inject:SWAGGER_ENDPOINT--
  app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "EShop.Store.Catalog v1"));
  // --inject:SWAGGER_ENDPOINT--
}

app.UseRouting();
// --inject:AUTHENTICATION--
// --inject:AUTHENTICATION--
app.UseAuthorization();

app.MapControllers();
// --inject:ACTORS--
// --inject:ACTORS--
app.MapHubs(opt => opt.ConfigureTransports(builder.Configuration));
// --inject:MESSAGING--
// --inject:MESSAGING--
// --inject:GRAPHQL_ENDPOINT--
// --inject:GRAPHQL_ENDPOINT--
// --inject:MIGRATE--
app.Migrate();
// --inject:MIGRATE--
app.Run();
/* #end-template net6/program.ejs */
