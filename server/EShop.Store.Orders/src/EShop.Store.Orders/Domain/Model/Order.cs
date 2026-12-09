/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/model/entity.ejs */
// @c4-id: 3caf420a-0472-e010-3c01-5c610f17e2dd (entity)
// --inject:USING--
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Collections.Generic;
// --inject:USING--
using System;

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Orders.Domain.Model
{
  /// <summary>
  /// A placed order: shipping data, payment method, amounts in euro cents, status and lines. No card data is ever stored.
  /// </summary>
  public partial class Order : EntityBase
  {
    // --inject:CLASS_DEFINITION_1--
    // --inject:FIELDS--
    /// <summary>
    /// Order number ORD-YYYYMMDD-XXXXXXXX
    /// </summary>
    public required string Number { get; set; }

    /// <summary>
    /// The status of the Order.
    /// </summary>
    public required OrderStatus Status { get; set; }

    /// <summary>
    /// The paymentMethod of the Order.
    /// </summary>
    public required PaymentMethod PaymentMethod { get; set; }

    /// <summary>
    /// The couponCode of the Order.
    /// </summary>
    public string? CouponCode { get; set; }

    /// <summary>
    /// The discountCents of the Order.
    /// </summary>
    public int DiscountCents { get; set; }

    /// <summary>
    /// The subtotalCents of the Order.
    /// </summary>
    public int SubtotalCents { get; set; }

    /// <summary>
    /// The shippingCents of the Order.
    /// </summary>
    public int ShippingCents { get; set; }

    /// <summary>
    /// The totalCents of the Order.
    /// </summary>
    public int TotalCents { get; set; }

    /// <summary>
    /// Customer first name
    /// </summary>
    public required string Name { get; set; }

    /// <summary>
    /// The surname of the Order.
    /// </summary>
    public required string Surname { get; set; }

    /// <summary>
    /// Street address
    /// </summary>
    public required string Address { get; set; }

    /// <summary>
    /// The postalCode of the Order.
    /// </summary>
    public required string PostalCode { get; set; }

    /// <summary>
    /// The city of the Order.
    /// </summary>
    public required string City { get; set; }

    /// <summary>
    /// The phonePrefix of the Order.
    /// </summary>
    public required string PhonePrefix { get; set; }

    /// <summary>
    /// The phone of the Order.
    /// </summary>
    public required string Phone { get; set; }

    /// <summary>
    /// The email of the Order.
    /// </summary>
    public required string Email { get; set; }

    /// <summary>
    /// The order lines
    /// </summary>
    public required ICollection<OrderItem> Items { get; set; }

    /// <summary>
    /// Creation date of the entity
    /// </summary>
    public DateTime? CreatedAt { get; set; }

    /// <summary>
    /// Last update date of the entity
    /// </summary>
    public DateTime? UpdatedAt { get; set; }

    /// <summary>
    /// Current version (increments after each change)
    /// </summary>
    public int? EntityVersion { get; set; }

    // --inject:FIELDS--
    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/domain/model/entity.ejs */
