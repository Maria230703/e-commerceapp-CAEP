using System.Collections.Generic;
using EShop.Store.Orders.Domain.Services;
using EShop.Store.Orders.Dto;
using FluentAssertions;
using Xunit;

namespace EShop.Store.Orders.UnitTests.Services
{
  /// <summary>
  /// Unit tests of the order rules service.
  /// </summary>
  public class OrderRulesServiceTests
  {
    private static IEnumerable<OrderItem> ItemsWithSubtotal(int subtotalCents)
    {
      if (subtotalCents == 0)
      {
        return new List<OrderItem>();
      }

      return new List<OrderItem>
      {
        new OrderItem { ProductSlug = "vaso-duna", ProductName = "Vaso Duna", UnitPriceCents = subtotalCents, Quantity = 1 }
      };
    }

    // §REQ:ORDR-ORDR-RLS-2P3MWS
    [Theory(DisplayName = "service:OrderRulesService::calculateQuote shipping threshold")]
    [InlineData(3400, 490, 3890)]
    [InlineData(7890, 490, 8380)]
    [InlineData(7900, 0, 7900)]
    [InlineData(12300, 0, 12300)]
    [InlineData(0, 0, 0)]
    public void CalculateQuote_ChargesShippingBelowThreshold(int subtotalCents, int shippingCents, int totalCents)
    {
      Quote quote = new OrderRulesService().CalculateQuote(ItemsWithSubtotal(subtotalCents), null);

      quote.SubtotalCents.Should().Be(subtotalCents);
      quote.ShippingCents.Should().Be(shippingCents);
      quote.DiscountCents.Should().Be(0);
      quote.TotalCents.Should().Be(totalCents);
    }

    // §REQ:ORDR-ORDR-RLS-2P3MWS
    [Fact(DisplayName = "service:OrderRulesService::calculateQuote sums quantity times unit price")]
    public void CalculateQuote_SumsLines()
    {
      var items = new List<OrderItem>
      {
        new OrderItem { ProductSlug = "vaso-duna", ProductName = "Vaso Duna", UnitPriceCents = 3400, Quantity = 2 },
        new OrderItem { ProductSlug = "candela-vaniglia", ProductName = "Candela Vaniglia", UnitPriceCents = 2200, Quantity = 1 }
      };

      Quote quote = new OrderRulesService().CalculateQuote(items, null);

      quote.SubtotalCents.Should().Be(9000);
      quote.ShippingCents.Should().Be(0);
      quote.TotalCents.Should().Be(9000);
      quote.CouponApplied.Should().BeFalse();
    }

    // §REQ:ORDR-ORDR-RLS-2KDT4R
    [Theory(DisplayName = "service:OrderRulesService::calculateQuote free-shipping progress")]
    [InlineData(3400, 4500)]
    [InlineData(7899, 1)]
    [InlineData(7900, 0)]
    [InlineData(8900, 0)]
    public void CalculateQuote_ReportsFreeShippingRemaining(int subtotalCents, int missingCents)
    {
      Quote quote = new OrderRulesService().CalculateQuote(ItemsWithSubtotal(subtotalCents), null);

      quote.FreeShippingRemainingCents.Should().Be(missingCents);
    }
  }
}
