/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/request-base.ejs */
// @c4-id: 558ab4dd-7f6e-d8e0-43e3-7a432ecf865d (operation)
using System;
using System.Collections.Generic;

namespace EShop.Store.Orders.Dto.OrderEnvelopes
{
  public class QuoteOrderRequest
  {
    /// <summary>
    /// Cart lines
    /// </summary>
    public required IEnumerable<OrderLineInput> Lines { get; set; }
    /// <summary>
    /// Coupon typed by the customer
    /// </summary>
    public string? CouponCode { get; set; }
  }
}

/* #end-template microservice-root/dto/request-base.ejs */
