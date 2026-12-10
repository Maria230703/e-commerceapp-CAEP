/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/response-base.ejs */
// @c4-id: 247f0441-c7e2-44b8-34fd-ee4280ca85aa (operation)
using System;

namespace EShop.Store.Orders.Dto.Return
{
  public class FindOrderForReturnResponse
  {
    /// <summary>
    /// The order found
    /// </summary>
    public required ReturnLookup Order { get; set; }
  }
}

/* #end-template microservice-root/dto/response-base.ejs */
