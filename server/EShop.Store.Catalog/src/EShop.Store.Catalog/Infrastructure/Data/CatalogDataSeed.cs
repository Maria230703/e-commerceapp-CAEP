/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
\**********************************************************/

/* #begin-template microservice-root/infrastructure/data-seed.ejs */
// @c4-id: b137290f-5344-d1c4-33e8-00889978ecd0 (service)
using System;
using System.Collections.Generic;
using System.Linq;
using CodeArchitects.Platform.Data;
using EShop.Store.Catalog.Domain.Model;

namespace EShop.Store.Catalog.Infrastructure.Data
{
  public class CatalogDataSeed : DataSeed
  {
    private const string Origin = "Made in Italy";

    /// <summary>
    /// Seeds the six products of the catalogue with fixed ids, so the platform seeder (which inserts a
    /// type only into an empty table) never duplicates them on restart.
    /// Requirements: §REQ:CTLG-SRVC-43SHQF, §REQ:CTLG-SRVC-5HUGDG, §REQ:CTLG-SRVC-6MKQSC, §REQ:CTLG-SRVC-8PVAFR, §REQ:CTLG-SRVC-9ESTH5.
    /// </summary>
    /// <param name="seeder">The platform seeder.</param>
    public override void Seed(ISeeder seeder)
    {
      seeder.Seed(
        Create("11111111-1111-1111-1111-111111111111", "lampada-lume", "Lampada Lume", ProductCategory.Arredo, 8900,
          "Paralume in lino e base in metallo. Luce calda e diffusa.",
          "altezza 45 cm, diametro paralume 28 cm, diametro base 16 cm",
          "lino, metallo, porta lampadina in acciaio inox", null, 4, 1, "Design"),
        Create("22222222-2222-2222-2222-222222222222", "specchio-orbita", "Specchio Orbita", ProductCategory.Arredo, 11900,
          "Specchio tondo con bordo sottile in metallo.",
          "diametro 100 cm",
          "metallo, vetro, retro in truciolato", null, 2, 2, "Novità"),
        Create("33333333-3333-3333-3333-333333333333", "portavaso-trama", "Portavaso Trama", ProductCategory.Arredo, 4500,
          "Intreccio in rattan naturale con fondo impermeabile.",
          "diametro esterno 34 cm, diametro interno 27 cm, altezza 33 cm",
          "rattan naturale, fondo impermeabile", null, 3, 3, "Artigianale"),
        Create("44444444-4444-4444-4444-444444444444", "vaso-duna", "Vaso Duna", ProductCategory.Oggettistica, 3400,
          "Ceramica smaltata a mano con finitura opaca.",
          "altezza 30 cm, diametro pancia 22 cm, imboccatura 13 cm, base 11 cm",
          "ceramica smaltata", "bianco latte e arancione", 3, 4, "Naturale"),
        Create("55555555-5555-5555-5555-555555555555", "candela-vaniglia", "Candela Vaniglia", ProductCategory.Oggettistica, 2200,
          "Cera vegetale in vasetto di vetro riutilizzabile.",
          "altezza 10 cm, diametro 8,5 cm, peso della cera 275 g",
          "cera vegetale, vasetto in vetro", null, 3, 5, "Profumata"),
        Create("66666666-6666-6666-6666-666666666666", "cornice-atelier", "Cornice Atelier", ProductCategory.Cornici, 2900,
          "Profilo in plastica con vetro antiriflesso.",
          "40 x 60 cm",
          "plastica, vetro antiriflesso, retro in sughero, ganci in acciaio", null, 2, 6, "Elegante"));
    }

    private static Product Create(
      string id, string slug, string name, ProductCategory category, int priceCents,
      string description, string dimensions, string materials, string? color, int photos, int sortOrder, string badge)
    {
      return new Product
      {
        Id = Guid.Parse(id),
        Slug = slug,
        Name = name,
        Category = category,
        PriceCents = priceCents,
        Description = description,
        Badge = badge,
        Dimensions = dimensions,
        Materials = materials,
        Color = color,
        Origin = Origin,
        ImageUrls = Enumerable.Range(1, photos).Select(n => $"/assets/product-images/{slug}-{n}.jpg").ToList(),
        SortOrder = sortOrder
      };
    }
  }
}

/* #end-template microservice-root/infrastructure/data-seed.ejs */
