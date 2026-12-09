/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/infrastructure/services/ag-dto.ejs */
// @c4-id: 26fcbeba-cac1-8c01-7ee2-633fc340b775 (dto)
using System;
using System.Collections.Generic;

namespace EShop.Store.Orders.Dto.Catalog
{
  /// <summary>
  /// A product on sale in the shop (home decor or picture frame), identified by its stable slug.
  /// </summary>
  public partial class Product : EntityDTO
  {

    /// <summary>
    /// Stable business key used by cart, favourites and routes, e.g. lampada-lume
    /// </summary>
    public required string Slug { get; set; }
    /// <summary>
    /// The name of the Product.
    /// </summary>
    public required string Name { get; set; }
    /// <summary>
    /// The category of the Product.
    /// </summary>
    public required ProductCategory Category { get; set; }
    /// <summary>
    /// Unit price in euro cents
    /// </summary>
    public int PriceCents { get; set; }
    /// <summary>
    /// The description of the Product.
    /// </summary>
    public required string Description { get; set; }
    /// <summary>
    /// The badge of the Product.
    /// </summary>
    public string? Badge { get; set; }
    /// <summary>
    /// The dimensions of the Product.
    /// </summary>
    public required string Dimensions { get; set; }
    /// <summary>
    /// The materials of the Product.
    /// </summary>
    public required string Materials { get; set; }
    /// <summary>
    /// The color of the Product.
    /// </summary>
    public string? Color { get; set; }
    /// <summary>
    /// The origin of the Product.
    /// </summary>
    public required string Origin { get; set; }
    /// <summary>
    /// Ordered gallery photos, first is the main one
    /// </summary>
    public required List<string> ImageUrls { get; set; }
    /// <summary>
    /// Position in the featured order of the catalogue
    /// </summary>
    public int SortOrder { get; set; }
  }
}

/* #end-template microservice-root/infrastructure/services/ag-dto.ejs */
