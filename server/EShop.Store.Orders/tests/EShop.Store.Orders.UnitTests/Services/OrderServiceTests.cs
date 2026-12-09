using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using EShop.Store.Orders.Application.Services;
using EShop.Store.Orders.Domain.Exceptions;
using EShop.Store.Orders.Domain.Services;
using EShop.Store.Orders.Dto;
using EShop.Store.Orders.Infrastructure.Services;
using FluentAssertions;
using Moq;
using Xunit;

namespace EShop.Store.Orders.UnitTests.Services
{
  /// <summary>
  /// Unit tests of the order application service.
  /// </summary>
  public class OrderServiceTests
  {
    // §REQ:ORDR-ORDR-RLS-2P3MWS
    [Fact(DisplayName = "service:OrderService::quoteOrder prices lines from Catalog and applies the rules")]
    public async Task QuoteOrder_PricesLinesThroughCatalogAndRules()
    {
      var catalog = new Mock<ICatalogClientService>();
      catalog
        .Setup(c => c.PriceLine("vaso-duna", 2, It.IsAny<CancellationToken>()))
        .ReturnsAsync(new OrderItem { ProductSlug = "vaso-duna", ProductName = "Vaso Duna", UnitPriceCents = 3400, Quantity = 2 });

      Quote quote = await new OrderService(catalog.Object, new OrderRulesService()).QuoteOrder(
        new List<OrderLineInput> { new OrderLineInput { ProductSlug = "vaso-duna", Quantity = 2 } }, null, CancellationToken.None);

      quote.SubtotalCents.Should().Be(6800);
      quote.ShippingCents.Should().Be(490);
      quote.DiscountCents.Should().Be(0);
      quote.TotalCents.Should().Be(7290);
      quote.FreeShippingRemainingCents.Should().Be(1100);
      quote.CouponApplied.Should().BeFalse();
    }

    // §REQ:ORDR-ORDR-RLS-2P3MWS
    [Fact(DisplayName = "service:OrderService::quoteOrder empty cart")]
    public async Task QuoteOrder_EmptyCart_IsAllZero()
    {
      var catalog = new Mock<ICatalogClientService>();

      Quote quote = await new OrderService(catalog.Object, new OrderRulesService()).QuoteOrder(
        new List<OrderLineInput>(), null, CancellationToken.None);

      quote.SubtotalCents.Should().Be(0);
      quote.ShippingCents.Should().Be(0);
      quote.DiscountCents.Should().Be(0);
      quote.TotalCents.Should().Be(0);
      quote.FreeShippingRemainingCents.Should().Be(0);
      quote.CouponApplied.Should().BeFalse();
      catalog.VerifyNoOtherCalls();
    }

    // §REQ:ORDR-ORDR-RLS-2P3MWS
    [Theory(DisplayName = "service:OrderService::quoteOrder quantity out of range")]
    [InlineData(0)]
    [InlineData(-1)]
    [InlineData(101)]
    public async Task QuoteOrder_QuantityOutOfRange_IsRefused(int quantity)
    {
      var catalog = new Mock<ICatalogClientService>();

      Func<Task> act = () => new OrderService(catalog.Object, new OrderRulesService()).QuoteOrder(
        new List<OrderLineInput> { new OrderLineInput { ProductSlug = "vaso-duna", Quantity = quantity } }, null, CancellationToken.None);

      await act.Should().ThrowAsync<InvalidOrderLineException>();
      catalog.VerifyNoOtherCalls();
    }
  }
}
