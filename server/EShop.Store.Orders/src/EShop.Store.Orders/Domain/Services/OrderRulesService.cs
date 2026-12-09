/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
// @c4-id: 51b6c419-6afe-bbb6-86ff-32db48eec2c0 (domain-service)
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using CodeArchitects.Platform.Data.Tracking;
using EShop.Store.Orders.Dto;
using System.Threading;
using CodeArchitects.Platform.Data;
using EShop.Store.Orders.Domain.Repositories;
// <custom:using>
using System;
// </custom:using>
namespace EShop.Store.Orders.Domain.Services
{
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class OrderRulesService : IOrderRulesService
  {
    // <custom:parameters>
    private const int FreeShippingThresholdCents = 7900;
    private const int ShippingCents = 490;
    // </custom:parameters>
    public OrderRulesService(
    // <custom:constructorParameters>
    // </custom:constructorParameters>
    )
    {
      // <custom:constructorBody>
      // </custom:constructorBody>
    }

    // @c4-id: 6503189b-d275-9f1a-9169-fb9f88b22301 (method)
    /// <inheritdoc />
    public PaymentResult AuthorizeCardPayment(CardDetails card, DateTime now)
    {
      // <custom:AuthorizeCardPayment>
      throw new NotImplementedException();
      // </custom:AuthorizeCardPayment>
    }

    // @c4-id: 3fec1037-27b6-4927-175f-6e9ed9cdf592 (method)
    /// <inheritdoc />
    public Quote CalculateQuote(IEnumerable<OrderItem> items, string? couponCode)
    {
      // <custom:CalculateQuote>
      // Requirements: §REQ:ORDR-ORDR-RLS-2P3MWS, §REQ:ORDR-ORDR-RLS-2KDT4R.
      int subtotal = items.Sum(i => i.UnitPriceCents * i.Quantity);
      int shipping = subtotal == 0 || subtotal >= FreeShippingThresholdCents ? 0 : ShippingCents;
      int discount = 0;
      return new Quote
      {
        SubtotalCents = subtotal,
        ShippingCents = shipping,
        DiscountCents = discount,
        TotalCents = subtotal + shipping - discount,
        FreeShippingRemainingCents = Math.Max(0, FreeShippingThresholdCents - subtotal),
        CouponApplied = false
      };
      // </custom:CalculateQuote>
    }

    // @c4-id: 0a7a32a7-23da-6fda-e717-0560420478c0 (method)
    /// <inheritdoc />
    public CouponInfo GetCouponInfo()
    {
      // <custom:GetCouponInfo>
      throw new NotImplementedException();
      // </custom:GetCouponInfo>
    }

    // @c4-id: c1d2a573-f04e-083c-b885-0322762c7d9f (method)
    /// <inheritdoc />
    public CouponCheck ValidateCoupon(string code, int subtotalCents)
    {
      // <custom:ValidateCoupon>
      throw new NotImplementedException();
      // </custom:ValidateCoupon>
    }

    // @c4-id: c7663e83-3bc2-f533-bce2-c6e51ebaa9dc (method)
    /// <inheritdoc />
    public IEnumerable<FieldError> ValidateShippingAddress(ShippingAddress address)
    {
      // <custom:ValidateShippingAddress>
      throw new NotImplementedException();
      // </custom:ValidateShippingAddress>
    }

    // <custom:methods>
    // </custom:methods>
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
