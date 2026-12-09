/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
\**********************************************************/

/* #begin-template integration-test/controller-test-fixture.ejs */
// @c4-id: b137290f-5344-d1c4-33e8-00889978ecd0 (service)
using Microsoft.AspNetCore.Mvc;
using System;
using System.Net.Http;
using System.Reflection;

namespace EShop.Store.Catalog.IntegrationTests
{
  public abstract class ControllerTestFixture<TController> : IntegrationTestFixture
  {
    private bool _isDisposed;

    protected ControllerTestFixture()
    {
      HttpClient = Server.CreateClient();
      HttpClient.BaseAddress = new Uri(HttpClient.BaseAddress ?? new Uri("http://localhost"), ControllerRoute);
    }

    protected HttpClient HttpClient { get; }

    protected virtual string ControllerRoute => typeof(TController).GetCustomAttribute<RouteAttribute>(inherit : true) ?.Template ??
    throw new Exception($"Could not find attribute ${nameof(RouteAttribute)} on type {typeof(TController).FullName}. Please define the attribute or override this property.");

    protected override void Dispose(bool disposing)
    {
      if (_isDisposed) return;

      if (disposing)
      {
        HttpClient.Dispose();
      }

      base.Dispose(disposing);

      _isDisposed = true;
    }
  }
}

/* #end-template integration-test/controller-test-fixture.ejs */
