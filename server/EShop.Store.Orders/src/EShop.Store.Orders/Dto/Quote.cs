/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/dto.ejs */
// @c4-id: c02b6fd7-7438-0629-824c-4ebe45f2acc7 (dto)
using System;

namespace EShop.Store.Orders.Dto
{
  /// <summary>
  /// Amounts of a cart in euro cents, with free-shipping progress and coupon outcome.
  /// </summary>
  public partial class Quote
  {
    /// <summary>
    /// Sum of lines
    /// </summary>
    public int SubtotalCents { get; set; }
    /// <summary>
    /// 4,90 euro below 79,00 subtotal, else 0
    /// </summary>
    public int ShippingCents { get; set; }
    /// <summary>
    /// Coupon discount
    /// </summary>
    public int DiscountCents { get; set; }
    /// <summary>
    /// subtotal + shipping - discount
    /// </summary>
    public int TotalCents { get; set; }
    /// <summary>
    /// Cents missing to free shipping, 0 when unlocked
    /// </summary>
    public int FreeShippingRemainingCents { get; set; }
    /// <summary>
    /// Whether the coupon was accepted
    /// </summary>
    public bool CouponApplied { get; set; }
    /// <summary>
    /// Reason when a coupon was refused
    /// </summary>
    public string? CouponMessage { get; set; }
  }
}

/* #end-template microservice-root/dto/dto.ejs */
