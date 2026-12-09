/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/dto.ejs */
// @c4-id: d5bf9732-04cf-9685-01cc-cb5d07ead6ee (dto)
using System;

namespace EShop.Store.Orders.Dto
{
  /// <summary>
  /// The single coupon the site knows: code, percentage and minimum subtotal.
  /// </summary>
  public partial class CouponInfo
  {
    /// <summary>
    /// Coupon code
    /// </summary>
    public required string Code { get; set; }
    /// <summary>
    /// Percentage off the subtotal
    /// </summary>
    public int DiscountPercent { get; set; }
    /// <summary>
    /// Subtotal must be strictly greater than this
    /// </summary>
    public int MinimumSubtotalCents { get; set; }
  }
}

/* #end-template microservice-root/dto/dto.ejs */
