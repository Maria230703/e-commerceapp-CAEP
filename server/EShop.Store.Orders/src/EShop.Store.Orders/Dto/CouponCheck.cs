/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/dto.ejs */
// @c4-id: aa2af15f-14be-a017-2d5f-f31066e907c4 (dto)
using System;

namespace EShop.Store.Orders.Dto
{
  /// <summary>
  /// Outcome of validating a coupon code against a subtotal.
  /// </summary>
  public partial class CouponCheck
  {
    /// <summary>
    /// Whether the coupon can be applied
    /// </summary>
    public bool Valid { get; set; }
    /// <summary>
    /// Italian reason when not valid
    /// </summary>
    public string? Message { get; set; }
  }
}

/* #end-template microservice-root/dto/dto.ejs */
