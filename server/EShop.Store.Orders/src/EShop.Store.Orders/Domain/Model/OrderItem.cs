/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/model/entity.ejs */
// @c4-id: e7e971bf-45de-0236-7546-5e81913bc9c9 (entity)
// --inject:USING--
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
// --inject:USING--
using System;

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Orders.Domain.Model
{
  /// <summary>
  /// One order line: a catalogue product snapshot (name and unit price at purchase time) with its quantity.
  /// </summary>
  public partial class OrderItem : EntityBase
  {
    // --inject:CLASS_DEFINITION_1--
    // --inject:FIELDS--
    /// <summary>
    /// Catalog product slug
    /// </summary>
    public required string ProductSlug { get; set; }

    /// <summary>
    /// Product name at purchase time
    /// </summary>
    public required string ProductName { get; set; }

    /// <summary>
    /// Unit price in euro cents at purchase time
    /// </summary>
    public int UnitPriceCents { get; set; }

    /// <summary>
    /// The quantity of the OrderItem.
    /// </summary>
    public int Quantity { get; set; }

    /// <summary>
    /// Owning order
    /// </summary>
    public Guid OrderId { get; set; }

    /// <summary>
    /// Owning order navigation
    /// </summary>
    public required Order Order { get; set; }

    // --inject:FIELDS--
    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/domain/model/entity.ejs */
