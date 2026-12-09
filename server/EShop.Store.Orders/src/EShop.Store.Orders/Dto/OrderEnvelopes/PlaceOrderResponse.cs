/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/response-base.ejs */
// @c4-id: db27d9d7-660f-1d15-6e77-ee1e4d18235e (operation)
using System;

namespace EShop.Store.Orders.Dto.OrderEnvelopes
{
  public class PlaceOrderResponse
  {
    /// <summary>
    /// Outcome
    /// </summary>
    public required OrderConfirmation Confirmation { get; set; }
  }
}

/* #end-template microservice-root/dto/response-base.ejs */
