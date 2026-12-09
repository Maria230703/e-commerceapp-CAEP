/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template unit-test/controller/custom-tests.ejs */
// @c4-id: 5244153f-7d4f-60ed-81d7-a8302aba2c3e (controller)
using System.Diagnostics.CodeAnalysis;
using System.Threading.Tasks;
using Xunit;
// <custom:using>
using System;
// </custom:using>
namespace EShop.Store.Orders.UnitTests.Controllers
{
  /// <summary>
  /// OrderControllerTests implementation
  /// </summary>
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class OrderControllerTests : OrderControllerBaseTests
  {
    // <custom:parameters>
    // </custom:parameters>
    /// <summary>
    /// OrderControllerTests constructor
    /// </summary>
    public OrderControllerTests(
    // <custom:constructorParameters>
    // </custom:constructorParameters>
    ) : base()
    {
      // <custom:constructorBody>
      // </custom:constructorBody>
    }

    // @c4-id: ddd39770-2b47-cf07-1488-4bb8dfb531e3 (operation)
    /// <inheritdoc />
    public override async Task GetCouponInfo_Test()
    {
      // <custom:GetCouponInfo_Test>
      throw new NotImplementedException();
      // </custom:GetCouponInfo_Test>
    }

    // @c4-id: db27d9d7-660f-1d15-6e77-ee1e4d18235e (operation)
    /// <inheritdoc />
    public override async Task PlaceOrder_Test()
    {
      // <custom:PlaceOrder_Test>
      throw new NotImplementedException();
      // </custom:PlaceOrder_Test>
    }

    // @c4-id: 558ab4dd-7f6e-d8e0-43e3-7a432ecf865d (operation)
    /// <inheritdoc />
    public override async Task QuoteOrder_Test()
    {
      // <custom:QuoteOrder_Test>
      throw new NotImplementedException();
      // </custom:QuoteOrder_Test>
    }

    // <custom:methods>
    // </custom:methods>
  }

  #region base OrderControllerTests test class implementation
  /// <summary>
  /// controller Order tests
  /// </summary>
  /// <remarks>complete all automatically generated tests</remarks>
  [ExcludeFromCodeCoverage]
  public abstract class OrderControllerBaseTests
  {
    // @c4-id: ddd39770-2b47-cf07-1488-4bb8dfb531e3 (operation)
    /// <summary>
    /// controller API method GetCouponInfo unit test prototype
    /// </summary>
    [Fact(DisplayName = "controller:OrdersOrder::getCouponInfo")]
    public abstract Task GetCouponInfo_Test();

    // @c4-id: db27d9d7-660f-1d15-6e77-ee1e4d18235e (operation)
    /// <summary>
    /// controller API method PlaceOrder unit test prototype
    /// </summary>
    [Fact(DisplayName = "controller:OrdersOrder::placeOrder")]
    public abstract Task PlaceOrder_Test();

    // @c4-id: 558ab4dd-7f6e-d8e0-43e3-7a432ecf865d (operation)
    /// <summary>
    /// controller API method QuoteOrder unit test prototype
    /// </summary>
    [Fact(DisplayName = "controller:OrdersOrder::quoteOrder")]
    public abstract Task QuoteOrder_Test();

    // <custom:baseMethods>
    // </custom:baseMethods>
  }
  #endregion base OrderControllerTests test class implementation
}
/* #end-template unit-test/controller/custom-tests.ejs */
