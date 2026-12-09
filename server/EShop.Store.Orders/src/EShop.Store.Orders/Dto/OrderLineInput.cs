/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/dto.ejs */
// @c4-id: a440db80-4115-1c49-6d8f-12b3d1ab32e3 (dto)
using System;

namespace EShop.Store.Orders.Dto
{
  /// <summary>
  /// A cart line sent by the storefront: product slug and quantity. Prices are never sent.
  /// </summary>
  public partial class OrderLineInput
  {
    /// <summary>
    /// Catalog product slug
    /// </summary>
    public required string ProductSlug { get; set; }
    /// <summary>
    /// Pieces, 1 to 100
    /// </summary>
    public int Quantity { get; set; }
  }
}

/* #end-template microservice-root/dto/dto.ejs */
