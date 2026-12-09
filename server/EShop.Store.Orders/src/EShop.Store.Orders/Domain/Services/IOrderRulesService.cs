/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-dependencies/dependency-interface.ejs */
// @c4-id: 51b6c419-6afe-bbb6-86ff-32db48eec2c0 (domain-service)
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
// --inject:using--
using EShop.Store.Orders.Dto;
// --inject:using--
namespace EShop.Store.Orders.Domain.Services
{
  // --inject:RESPONSES--
  // --inject:RESPONSES--
  // --inject:SERVICE_NAME--
  public interface IOrderRulesService
  // --inject:SERVICE_NAME--
  {
    // --inject:METHODS--
    // @c4-id: 6503189b-d275-9f1a-9169-fb9f88b22301 (method)
    /// <summary>
    /// Simulated authorization: only 4242 4242 4242 4242 is approved; expired, malformed or other cards are refused.
    /// </summary>
    /// <param name="card">Test card</param>
    /// <param name="now">Current instant, passed in so expiry is testable</param>
    PaymentResult AuthorizeCardPayment(CardDetails card, DateTime now);

    // @c4-id: 3fec1037-27b6-4927-175f-6e9ed9cdf592 (method)
    /// <summary>
    /// Totals of priced lines: subtotal, shipping (4,90 euro below 79,00, else free), coupon discount (10% only above 50,00, FirstPurchase only) and free-shipping progress.
    /// </summary>
    /// <param name="items">Priced lines</param>
    /// <param name="couponCode">Coupon typed by the customer</param>
    Quote CalculateQuote(IEnumerable<OrderItem> items, string? couponCode);

    // @c4-id: 0a7a32a7-23da-6fda-e717-0560420478c0 (method)
    /// <summary>
    /// The one coupon the site knows.
    /// </summary>
    CouponInfo GetCouponInfo();

    // @c4-id: c1d2a573-f04e-083c-b885-0322762c7d9f (method)
    /// <summary>
    /// Checks a code against a subtotal: unknown code and subtotal not above 50,00 are refused.
    /// </summary>
    /// <param name="code">Coupon code, case-insensitive</param>
    /// <param name="subtotalCents">Subtotal in cents</param>
    CouponCheck ValidateCoupon(string code, int subtotalCents);

    // @c4-id: c7663e83-3bc2-f533-bce2-c6e51ebaa9dc (method)
    /// <summary>
    /// Required fields, 5-digit postal code, European phone prefix, phone digits and email format.
    /// </summary>
    /// <param name="address">Data to check</param>
    IEnumerable<FieldError> ValidateShippingAddress(ShippingAddress address);

    // --inject:METHODS--
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-interface.ejs */
