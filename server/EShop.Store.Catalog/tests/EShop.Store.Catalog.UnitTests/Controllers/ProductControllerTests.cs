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
      throw new NotImplementedException();
      // </custom:GetProductById_Test>
    }

    // @c4-id: 5f05d420-c149-3124-1f1a-27c2db93b932 (operation)
    /// <inheritdoc />
    public override async Task GetProductBySlug_Test()
    {
      // <custom:GetProductBySlug_Test>
      throw new NotImplementedException();
      // </custom:GetProductBySlug_Test>
    }

    // @c4-id: ac736cfa-a87e-9b68-56ce-a4dead3bc4e9 (operation)
    /// <inheritdoc />
    public override async Task GetProducts_Test()
    {
      // <custom:GetProducts_Test>
      throw new NotImplementedException();
      // </custom:GetProducts_Test>
    }

    // <custom:methods>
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
