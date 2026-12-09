/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: 26fcbeba-cac1-8c01-7ee2-633fc340b775 (dto)
import { JsonEnum } from '@caep/reflection';
import { AppValidators } from 'src/app/app.validators';
import { ProductCategory, ProductCategoryEnum } from './product-category.enum';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * A product on sale in the shop (home decor or picture frame), identified by its stable slug.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Catalog.Dto.Product, EShop.Store.Catalog' })
@Entity({
  name: 'EShop.Store.Catalog.Dto.Product',
  keys: ['id']
})
export class Product extends BaseEntity {
  /**
   * Stable business key used by cart, favourites and routes, e.g. lampada-lume
   */
  @JsonIgnore() private _slug?: string;
  /**
   * The name of the Product.
   */
  @JsonIgnore() private _name?: string;
  /**
   * The category of the Product.
   */
  @JsonIgnore() private _category?: ProductCategory;
  /**
   * Unit price in euro cents
   */
  @JsonIgnore() private _priceCents?: number;
  /**
   * The description of the Product.
   */
  @JsonIgnore() private _description?: string;
  /**
   * The badge of the Product.
   */
  @JsonIgnore() private _badge?: string;
  /**
   * The dimensions of the Product.
   */
  @JsonIgnore() private _dimensions?: string;
  /**
   * The materials of the Product.
   */
  @JsonIgnore() private _materials?: string;
  /**
   * The color of the Product.
   */
  @JsonIgnore() private _color?: string;
  /**
   * The origin of the Product.
   */
  @JsonIgnore() private _origin?: string;
  /**
   * Ordered gallery photos, first is the main one
   */
  @JsonIgnore() private _imageUrls?: string[];
  /**
   * Position in the featured order of the catalogue
   */
  @JsonIgnore() private _sortOrder?: number;
  // <custom:fields>
  // </custom:fields>
  /**
   * Stable business key used by cart, favourites and routes, e.g. lampada-lume
   */
  @Enumerable()
  public get slug(): string { return this.getProperty('slug'); }
  public set slug(value: string) { this.setProperty('slug', value); }
  /**
   * The name of the Product.
   */
  @Enumerable()
  public get name(): string { return this.getProperty('name'); }
  public set name(value: string) { this.setProperty('name', value); }
  /**
   * The category of the Product.
   */
  @Enumerable()
  @JsonEnum(ProductCategoryEnum)
  public get category(): ProductCategory { return this.getProperty('category'); }
  public set category(value: ProductCategory) { this.setProperty('category', value); }
  /**
   * Unit price in euro cents
   */
  @Enumerable()
  public get priceCents(): number { return this.getProperty('priceCents'); }
  public set priceCents(value: number) { this.setProperty('priceCents', value); }
  /**
   * The description of the Product.
   */
  @Enumerable()
  public get description(): string { return this.getProperty('description'); }
  public set description(value: string) { this.setProperty('description', value); }
  /**
   * The badge of the Product.
   */
  @Enumerable()
  public get badge(): string { return this.getProperty('badge'); }
  public set badge(value: string) { this.setProperty('badge', value); }
  /**
   * The dimensions of the Product.
   */
  @Enumerable()
  public get dimensions(): string { return this.getProperty('dimensions'); }
  public set dimensions(value: string) { this.setProperty('dimensions', value); }
  /**
   * The materials of the Product.
   */
  @Enumerable()
  public get materials(): string { return this.getProperty('materials'); }
  public set materials(value: string) { this.setProperty('materials', value); }
  /**
   * The color of the Product.
   */
  @Enumerable()
  public get color(): string { return this.getProperty('color'); }
  public set color(value: string) { this.setProperty('color', value); }
  /**
   * The origin of the Product.
   */
  @Enumerable()
  public get origin(): string { return this.getProperty('origin'); }
  public set origin(value: string) { this.setProperty('origin', value); }
  /**
   * Ordered gallery photos, first is the main one
   */
  @Enumerable()
  public get imageUrls(): string[] { return this.getProperty('imageUrls'); }
  public set imageUrls(value: string[]) { this.setProperty('imageUrls', value); }
  /**
   * Position in the featured order of the catalogue
   */
  @Enumerable()
  public get sortOrder(): number { return this.getProperty('sortOrder'); }
  public set sortOrder(value: number) { this.setProperty('sortOrder', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<Product>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  public static getSchema(): any {
    const schema = {
      $schema: 'http://json-schema.org/draft-07/schema#',
      title: 'Product',
      name: 'Product',
      type: 'object',
      properties: {
        id: { type: 'string' },
        slug: {
          type: 'string',
          description: `Stable business key used by cart, favourites and routes, e.g. lampada-lume`
        },
        name: {
          type: 'string',
          description: `The name of the Product.`
        },
        priceCents: {
          type: 'number',
          description: `Unit price in euro cents`
        },
        description: {
          type: 'string',
          description: `The description of the Product.`
        },
        badge: {
          type: 'string',
          description: `The badge of the Product.`
        },
        dimensions: {
          type: 'string',
          description: `The dimensions of the Product.`
        },
        materials: {
          type: 'string',
          description: `The materials of the Product.`
        },
        color: {
          type: 'string',
          description: `The color of the Product.`
        },
        origin: {
          type: 'string',
          description: `The origin of the Product.`
        },
        imageUrls: {
          type: 'array',
          items: {
            type: 'string[]'
          },
          description: `Ordered gallery photos, first is the main one`
        },
        sortOrder: {
          type: 'number',
          description: `Position in the featured order of the catalogue`
        },
        category: {
          type: 'number',
          enum: [0, 1, 2],
          description: `The category of the Product.`
        }
      }
    };
    // <custom:getSchemaImplementation>
    // </custom:getSchemaImplementation>
    return schema;
  }
  // <custom:methods>
  // </custom:methods>
}
