/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/dto.ejs */
// @c4-id: 8e15d651-fa94-b03e-34b4-27ff0e081fa5 (dto)
using System;

namespace EShop.Store.Orders.Dto
{
  /// <summary>
  /// What the return form needs about an order found by number and email: its number and status, and whether a return can be requested. No address, phone, name or email.
  /// </summary>
  public partial class ReturnLookup
  {
    /// <summary>
    /// Order number
    /// </summary>
    public required string Number { get; set; }
    /// <summary>
    /// Current order status
    /// </summary>
    public required OrderStatus Status { get; set; }
    /// <summary>
    /// True when a return can be requested now
    /// </summary>
    public bool Eligible { get; set; }
    /// <summary>
    /// expired (more than 14 days after the order date) or unpaid (awaiting payment); empty when eligible
    /// </summary>
    public string? IneligibleReason { get; set; }
  }
}

/* #end-template microservice-root/dto/dto.ejs */
