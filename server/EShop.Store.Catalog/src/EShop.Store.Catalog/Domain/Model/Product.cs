/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/model/entity.ejs */
// @c4-id: 02ac9664-84ab-622d-cf2c-af76c5512e0c (entity)
// --inject:USING--
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Collections.Generic;
// --inject:USING--
using System;

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Catalog.Domain.Model
{
  /// <summary>
  /// A product on sale in the shop (home decor or picture frame), identified by its stable slug.
  /// </summary>
  public partial class Product : EntityBase
  {
    // --inject:CLASS_DEFINITION_1--
    // --inject:FIELDS--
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
    public required ICollection<string> ImageUrls { get; set; }

    /// <summary>
    /// Position in the featured order of the catalogue
    /// </summary>
    public int SortOrder { get; set; }

    // --inject:FIELDS--
    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/domain/model/entity.ejs */
