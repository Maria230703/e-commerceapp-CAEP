/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/request-base.ejs */
// @c4-id: db27d9d7-660f-1d15-6e77-ee1e4d18235e (operation)
using System;
using System.Collections.Generic;

namespace EShop.Store.Orders.Dto.OrderEnvelopes
{
  public class PlaceOrderRequest
  {
    /// <summary>
    /// Cart lines
    /// </summary>
    public required IEnumerable<OrderLineInput> Lines { get; set; }
    /// <summary>
    /// Shipping data
    /// </summary>
    public required ShippingAddress Address { get; set; }
    /// <summary>
    /// Chosen method
    /// </summary>
    public required PaymentMethod PaymentMethod { get; set; }
    /// <summary>
    /// Coupon typed by the customer
    /// </summary>
    public string? CouponCode { get; set; }
    /// <summary>
    /// Required when the method is Card
    /// </summary>
    public CardDetails? Card { get; set; }
  }
}

/* #end-template microservice-root/dto/request-base.ejs */
