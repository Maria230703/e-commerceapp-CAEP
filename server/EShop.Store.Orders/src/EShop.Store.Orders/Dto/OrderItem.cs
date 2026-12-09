/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/dto.ejs */
// @c4-id: 0d726659-6fdc-1215-0260-aa4004f7a7b3 (dto)
using System;

namespace EShop.Store.Orders.Dto
{
  /// <summary>
  /// One order line: a catalogue product snapshot (name and unit price at purchase time) with its quantity.
  /// </summary>
  public partial class OrderItem : EntityDTO
  {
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
  }
}

/* #end-template microservice-root/dto/dto.ejs */
