/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-dependencies/dependency-interface.ejs */
// @c4-id: 293ee5c7-88da-9556-bb12-1387715017d0 (domain-service)
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
// --inject:using--
using EShop.Store.Orders.Dto;
// --inject:using--
namespace EShop.Store.Orders.Application.Abstractions.Services
{
  // --inject:RESPONSES--
  // --inject:RESPONSES--
  // --inject:SERVICE_NAME--
  public interface IOrderService
  // --inject:SERVICE_NAME--
  {
    // --inject:METHODS--
    // @c4-id: dbf235d6-790d-56a2-48d1-f58f4745c070 (method)
    /// <summary>
    /// Returns the advertised coupon.
    /// </summary>
    /// <param name="cancellationToken">Cancellation token</param>
    Task<CouponInfo> GetCouponInfo(CancellationToken cancellationToken);

    // @c4-id: 62e4081e-263b-f751-f45b-0fd84cdf0732 (method)
    /// <summary>
    /// Validates, reprices from the Catalog, authorizes the payment, persists the order and returns its confirmation. Card data is never stored.
    /// </summary>
    /// <param name="lines">Cart lines</param>
    /// <param name="address">Shipping data</param>
    /// <param name="paymentMethod">Chosen method</param>
    /// <param name="couponCode">Coupon typed by the customer</param>
    /// <param name="card">Required when the method is Card</param>
    /// <param name="cancellationToken">Cancellation token</param>
    Task<OrderConfirmation> PlaceOrder(IEnumerable<OrderLineInput> lines, ShippingAddress address, PaymentMethod paymentMethod, string? couponCode, CardDetails? card, CancellationToken cancellationToken);

    // @c4-id: 60d26a3a-f808-88bf-5579-3b48660fc1d6 (method)
    /// <summary>
    /// Prices the lines with the Catalog and returns the Quote; unknown products are refused.
    /// </summary>
    /// <param name="lines">Cart lines</param>
    /// <param name="couponCode">Coupon typed by the customer</param>
    /// <param name="cancellationToken">Cancellation token</param>
    Task<Quote> QuoteOrder(IEnumerable<OrderLineInput> lines, string? couponCode, CancellationToken cancellationToken);

    // --inject:METHODS--
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-interface.ejs */
