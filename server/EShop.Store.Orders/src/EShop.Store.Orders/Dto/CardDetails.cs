/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/dto.ejs */
// @c4-id: 536ad77a-c24a-0c71-efd2-da82ff9bc3b8 (dto)
using System;

namespace EShop.Store.Orders.Dto
{
  /// <summary>
  /// Test card data for the simulated payment. Used only to authorize, never stored or logged.
  /// </summary>
  public partial class CardDetails
  {
    /// <summary>
    /// Card number, spaces allowed
    /// </summary>
    public required string Number { get; set; }
    /// <summary>
    /// Expiry as MM/YY
    /// </summary>
    public required string Expiry { get; set; }
    /// <summary>
    /// CVV, 3 or 4 digits
    /// </summary>
    public required string Code { get; set; }
  }
}

/* #end-template microservice-root/dto/dto.ejs */
