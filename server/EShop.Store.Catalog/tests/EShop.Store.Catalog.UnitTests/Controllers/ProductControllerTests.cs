/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template unit-test/controller/custom-tests.ejs */
// @c4-id: ce081eeb-a5cf-0872-1a9a-1a58f4ada5c9 (controller)
using System.Diagnostics.CodeAnalysis;
using System.Threading.Tasks;
using Xunit;
// <custom:using>
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Threading;
using EShop.Store.Catalog.Application.Abstractions.Services;
using EShop.Store.Catalog.Controllers;
using EShop.Store.Catalog.Dto;
using EShop.Store.Catalog.Dto.ProductEnvelopes;
using FluentAssertions;
using Mapster;
using MapsterMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Moq;
// </custom:using>
namespace EShop.Store.Catalog.UnitTests.Controllers
{
  /// <summary>
  /// ProductControllerTests implementation
  /// </summary>
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class ProductControllerTests : ProductControllerBaseTests
  {
    // <custom:parameters>
    // </custom:parameters>
    /// <summary>
    /// ProductControllerTests constructor
    /// </summary>
    public ProductControllerTests(
    // <custom:constructorParameters>
    // </custom:constructorParameters>
    ) : base()
    {
      // <custom:constructorBody>
      // </custom:constructorBody>
    }

    // @c4-id: ead34bbe-efac-3ca2-c08e-20925da8de22 (operation)
    /// <inheritdoc />
    public override async Task GetProductById_Test()
    {
      // <custom:GetProductById_Test>
      // Requirements: §REQ:CTLG-SRVC-7TNSEP.
      var known = SampleProduct();
      var service = new Mock<IProductService>();
      service.Setup(s => s.GetProductById(known.Id, It.IsAny<CancellationToken>())).ReturnsAsync(known);
      Guid unknownId = Guid.NewGuid();
      service.Setup(s => s.GetProductById(unknownId, It.IsAny<CancellationToken>())).ThrowsAsync(new KeyNotFoundException());
      var controller = new ProductController(new Mapper(new TypeAdapterConfig()), service.Object);

      var found = await controller.GetProductById(known.Id, CancellationToken.None);
      var missing = await controller.GetProductById(unknownId, CancellationToken.None);

      found.Result.Should().BeOfType<OkObjectResult>().Which.Value.Should().BeOfType<GetProductByIdResponse>().Which.Product.Should().BeSameAs(known);
      missing.Result.Should().BeOfType<NotFoundResult>();
      // </custom:GetProductById_Test>
    }

    // @c4-id: 5f05d420-c149-3124-1f1a-27c2db93b932 (operation)
    /// <inheritdoc />
    public override async Task GetProductBySlug_Test()
    {
      // <custom:GetProductBySlug_Test>
      // Requirements: §REQ:CTLG-SRVC-7TNSEP.
      var known = SampleProduct();
      var service = new Mock<IProductService>();
      service.Setup(s => s.GetProductBySlug("vaso-duna", It.IsAny<CancellationToken>())).ReturnsAsync(known);
      service.Setup(s => s.GetProductBySlug("divano-che-non-esiste", It.IsAny<CancellationToken>())).ThrowsAsync(new KeyNotFoundException());
      var controller = new ProductController(new Mapper(new TypeAdapterConfig()), service.Object);

      var found = await controller.GetProductBySlug("vaso-duna", CancellationToken.None);
      var missing = await controller.GetProductBySlug("divano-che-non-esiste", CancellationToken.None);

      found.Result.Should().BeOfType<OkObjectResult>().Which.Value.Should().BeOfType<GetProductBySlugResponse>().Which.Product.Should().BeSameAs(known);
      missing.Result.Should().BeOfType<NotFoundResult>();
      // </custom:GetProductBySlug_Test>
    }

    // @c4-id: ac736cfa-a87e-9b68-56ce-a4dead3bc4e9 (operation)
    /// <inheritdoc />
    public override async Task GetProducts_Test()
    {
      // <custom:GetProducts_Test>
      // Requirements: §REQ:CTLG-SRVC-43SHQF, §REQ:CTLG-SRVC-8B5GES, §REQ:CTLG-SRVC-6U5BVS.
      var list = new List<Product> { SampleProduct() };
      var service = new Mock<IProductService>();
      service.Setup(s => s.GetProducts(ProductCategory.Oggettistica, "duna", It.IsAny<CancellationToken>())).ReturnsAsync(list);
      var controller = new ProductController(new Mapper(new TypeAdapterConfig()), service.Object);

      var result = await controller.GetProducts(ProductCategory.Oggettistica, "duna", CancellationToken.None);

      result.Result.Should().BeOfType<OkObjectResult>().Which.Value.Should().BeOfType<GetProductsResponse>().Which.Products.Should().Equal(list);
      // </custom:GetProducts_Test>
    }

    // <custom:methods>
    private static Product SampleProduct() => new Product
    {
      Slug = "vaso-duna",
      Name = "Vaso Duna",
      Category = ProductCategory.Oggettistica,
      Description = "d",
      Dimensions = "d",
      Materials = "m",
      Origin = "Made in Italy",
      ImageUrls = new List<string>()
    };

    /// <summary>
    /// Requirements: §REQ:CTLG-SRVC-6X8SRB. The catalogue API is public and read-only.
    /// </summary>
    [Fact(DisplayName = "controller:CatalogProduct::read-only and public")]
    public void Controller_IsReadOnlyAndPublic()
    {
      MethodInfo[] actions = typeof(ProductController).GetMethods(BindingFlags.Public | BindingFlags.Instance | BindingFlags.DeclaredOnly);

      actions.Should().NotBeEmpty();
      actions.Should().OnlyContain(m => m.GetCustomAttributes<HttpGetAttribute>().Any());
      actions.Should().NotContain(m => m.GetCustomAttributes<HttpPostAttribute>().Any() || m.GetCustomAttributes<HttpPutAttribute>().Any() || m.GetCustomAttributes<HttpDeleteAttribute>().Any() || m.GetCustomAttributes<HttpPatchAttribute>().Any());
      typeof(ProductController).GetCustomAttributes<AuthorizeAttribute>().Should().BeEmpty();
      actions.Should().NotContain(m => m.GetCustomAttributes<AuthorizeAttribute>().Any());
    }
    // </custom:methods>
  }

  #region base ProductControllerTests test class implementation
  /// <summary>
  /// controller Product tests
  /// </summary>
  /// <remarks>complete all automatically generated tests</remarks>
  [ExcludeFromCodeCoverage]
  public abstract class ProductControllerBaseTests
  {
    // @c4-id: ead34bbe-efac-3ca2-c08e-20925da8de22 (operation)
    /// <summary>
    /// controller API method GetProductById unit test prototype
    /// </summary>
    [Fact(DisplayName = "controller:CatalogProduct::getProductById")]
    public abstract Task GetProductById_Test();

    // @c4-id: 5f05d420-c149-3124-1f1a-27c2db93b932 (operation)
    /// <summary>
    /// controller API method GetProductBySlug unit test prototype
    /// </summary>
    [Fact(DisplayName = "controller:CatalogProduct::getProductBySlug")]
    public abstract Task GetProductBySlug_Test();

    // @c4-id: ac736cfa-a87e-9b68-56ce-a4dead3bc4e9 (operation)
    /// <summary>
    /// controller API method GetProducts unit test prototype
    /// </summary>
    [Fact(DisplayName = "controller:CatalogProduct::getProducts")]
    public abstract Task GetProducts_Test();

    // <custom:baseMethods>
    // </custom:baseMethods>
  }
  #endregion base ProductControllerTests test class implementation
}
/* #end-template unit-test/controller/custom-tests.ejs */
