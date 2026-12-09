/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/dto.ejs */
// @c4-id: 2236ecb9-fee6-836a-ae13-e8092ff6c6bc (dto)
using System;

namespace EShop.Store.Orders.Dto
{
  /// <summary>
  /// Outcome of the simulated card authorization.
  /// </summary>
  public partial class PaymentResult
  {
    /// <summary>
    /// Whether the payment is approved
    /// </summary>
    public bool Approved { get; set; }
    /// <summary>
    /// Italian reason when refused
    /// </summary>
    public string? Message { get; set; }
  }
}

/* #end-template microservice-root/dto/dto.ejs */
