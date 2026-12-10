/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/request-base.ejs */
// @c4-id: 247f0441-c7e2-44b8-34fd-ee4280ca85aa (operation)
using System;

namespace EShop.Store.Orders.Dto.Return
{
  public class FindOrderForReturnRequest
  {
    /// <summary>
    /// Order number typed by the customer
    /// </summary>
    public required string OrderNumber { get; set; }
    /// <summary>
    /// Email used for the purchase
    /// </summary>
    public required string Email { get; set; }
  }
}

/* #end-template microservice-root/dto/request-base.ejs */
