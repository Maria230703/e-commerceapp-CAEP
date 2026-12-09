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
using System.Collections.Generic;
using System.Threading;
using EShop.Store.Orders.Application.Abstractions.Services;
using EShop.Store.Orders.Controllers;
using EShop.Store.Orders.Domain.Exceptions;
using EShop.Store.Orders.Dto;
using EShop.Store.Orders.Dto.OrderEnvelopes;
using FluentAssertions;
using Mapster;
using MapsterMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Moq;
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
      // Requirements: §REQ:ORDR-ORDR-API-23VS4U, §REQ:ORDR-ORDR-RLS-2P3MWS.
      var lines = new List<OrderLineInput> { new OrderLineInput { ProductSlug = "vaso-duna", Quantity = 2 } };
      var expected = new Quote { SubtotalCents = 6800, ShippingCents = 490, TotalCents = 7290, FreeShippingRemainingCents = 1100 };
      var service = new Mock<IOrderService>();
      service.Setup(s => s.QuoteOrder(lines, null, It.IsAny<CancellationToken>())).ReturnsAsync(expected);
      service.Setup(s => s.QuoteOrder(It.Is<IEnumerable<OrderLineInput>>(l => l != lines), null, It.IsAny<CancellationToken>()))
        .ThrowsAsync(new InvalidOrderLineException("Articolo non valido"));
      var controller = new OrderController(new Mapper(new TypeAdapterConfig()), service.Object);

      var ok = await controller.QuoteOrder(new QuoteOrderRequest { Lines = lines }, CancellationToken.None);
      var refused = await controller.QuoteOrder(
        new QuoteOrderRequest { Lines = new List<OrderLineInput> { new OrderLineInput { ProductSlug = "x", Quantity = 1 } } }, CancellationToken.None);

      ok.Result.Should().BeOfType<OkObjectResult>().Which.Value.Should().BeOfType<QuoteOrderResponse>().Which.Quote.Should().BeSameAs(expected);
      refused.Result.Should().BeOfType<BadRequestObjectResult>();
      var unavailable = new Mock<IOrderService>();
      unavailable.Setup(s => s.QuoteOrder(It.IsAny<IEnumerable<OrderLineInput>>(), null, It.IsAny<CancellationToken>()))
        .ThrowsAsync(new ServiceUnavailableException("Catalog"));
      var down = await new OrderController(new Mapper(new TypeAdapterConfig()), unavailable.Object)
        .QuoteOrder(new QuoteOrderRequest { Lines = lines }, CancellationToken.None);
      down.Result.Should().BeOfType<ObjectResult>().Which.StatusCode.Should().Be(503);
      typeof(OrderController).GetMethod("QuoteOrder")!.GetCustomAttributes(typeof(AuthorizeAttribute), true).Should().BeEmpty();
      typeof(OrderController).GetCustomAttributes(typeof(AuthorizeAttribute), true).Should().BeEmpty();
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
