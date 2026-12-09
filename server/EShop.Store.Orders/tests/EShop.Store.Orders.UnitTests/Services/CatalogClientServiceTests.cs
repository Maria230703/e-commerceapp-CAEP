using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using EShop.Store.Orders.Domain.Exceptions;
using EShop.Store.Orders.Dto;
using EShop.Store.Orders.Dto.Catalog;
using EShop.Store.Orders.Dto.Catalog.ProductEnvelopes;
using EShop.Store.Orders.Infrastructure.Services;
using FluentAssertions;
using Moq;
using Xunit;
using CatalogProductService = EShop.Store.Orders.Domain.Services.Catalog.Product.IProductService;

namespace EShop.Store.Orders.UnitTests.Services
{
  /// <summary>
  /// Unit tests of the Catalog client service.
  /// </summary>
  public class CatalogClientServiceTests
  {
    // §REQ:ORDR-CTLG-CLNT-93A8J3
    [Fact(DisplayName = "service:CatalogClientService::priceLine known product")]
    public async Task PriceLine_KnownProduct_IsPricedFromCatalog()
    {
      var catalog = new Mock<CatalogProductService>();
      catalog
        .Setup(c => c.GetProductBySlugAsync("vaso-duna", It.IsAny<CancellationToken>()))
        .ReturnsAsync(new GetProductBySlugResponse
        {
          Product = new Dto.Catalog.Product
          {
            Slug = "vaso-duna",
            Name = "Vaso Duna",
            Category = ProductCategory.Oggettistica,
            PriceCents = 3400,
            Description = "d",
            Dimensions = "d",
            Materials = "m",
            Origin = "Made in Italy",
            ImageUrls = new List<string>()
          }
        });

      OrderItem line = await new CatalogClientService(catalog.Object).PriceLine("vaso-duna", 2, CancellationToken.None);

      line.ProductSlug.Should().Be("vaso-duna");
      line.ProductName.Should().Be("Vaso Duna");
      line.UnitPriceCents.Should().Be(3400);
      line.Quantity.Should().Be(2);
    }

    // §REQ:ORDR-CTLG-CLNT-79TMEX
    [Fact(DisplayName = "service:CatalogClientService::priceLine unknown product")]
    public async Task PriceLine_UnknownProduct_IsRefused()
    {
      var catalog = new Mock<CatalogProductService>();
      catalog
        .Setup(c => c.GetProductBySlugAsync("divano-che-non-esiste", It.IsAny<CancellationToken>()))
        .ThrowsAsync(new HttpRequestException("not found", null, HttpStatusCode.NotFound));

      Func<Task> act = () => new CatalogClientService(catalog.Object).PriceLine("divano-che-non-esiste", 1, CancellationToken.None);

      (await act.Should().ThrowAsync<InvalidOrderLineException>()).WithMessage("Articolo non valido");
    }

    // §REQ:ORDR-CTLG-CLNT-7GKPK2
    [Fact(DisplayName = "service:CatalogClientService::priceLine catalog unavailable")]
    public async Task PriceLine_CatalogDown_IsServiceUnavailable()
    {
      var catalog = new Mock<CatalogProductService>();
      catalog
        .Setup(c => c.GetProductBySlugAsync(It.IsAny<string>(), It.IsAny<CancellationToken>()))
        .ThrowsAsync(new HttpRequestException("connection refused"));

      Func<Task> act = () => new CatalogClientService(catalog.Object).PriceLine("vaso-duna", 1, CancellationToken.None);

      await act.Should().ThrowAsync<ServiceUnavailableException>();
    }
  }
}
