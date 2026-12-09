/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: 0d726659-6fdc-1215-0260-aa4004f7a7b3 (dto)
import { AppValidators } from 'src/app/app.validators';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * One order line: a catalogue product snapshot (name and unit price at purchase time) with its quantity.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.OrderItem, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.OrderItem',
  keys: ['id']
})
export class OrderItem extends BaseEntity {
  /**
   * Catalog product slug
   */
  @JsonIgnore() private _productSlug?: string;
  /**
   * Product name at purchase time
   */
  @JsonIgnore() private _productName?: string;
  /**
   * Unit price in euro cents at purchase time
   */
  @JsonIgnore() private _unitPriceCents?: number;
  /**
   * The quantity of the OrderItem.
   */
  @JsonIgnore() private _quantity?: number;
  /**
   * Owning order
   */
  @JsonIgnore() private _orderId?: string;
  // <custom:fields>
  // </custom:fields>
  /**
   * Catalog product slug
   */
  @Enumerable()
  public get productSlug(): string { return this.getProperty('productSlug'); }
  public set productSlug(value: string) { this.setProperty('productSlug', value); }
  /**
   * Product name at purchase time
   */
  @Enumerable()
  public get productName(): string { return this.getProperty('productName'); }
  public set productName(value: string) { this.setProperty('productName', value); }
  /**
   * Unit price in euro cents at purchase time
   */
  @Enumerable()
  public get unitPriceCents(): number { return this.getProperty('unitPriceCents'); }
  public set unitPriceCents(value: number) { this.setProperty('unitPriceCents', value); }
  /**
   * The quantity of the OrderItem.
   */
  @Enumerable()
  public get quantity(): number { return this.getProperty('quantity'); }
  public set quantity(value: number) { this.setProperty('quantity', value); }
  /**
   * Owning order
   */
  @Enumerable()
  public get orderId(): string { return this.getProperty('orderId'); }
  public set orderId(value: string) { this.setProperty('orderId', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<OrderItem>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  public static getSchema(): any {
    const schema = {
      $schema: 'http://json-schema.org/draft-07/schema#',
      title: 'OrderItem',
      name: 'OrderItem',
      type: 'object',
      properties: {
        id: { type: 'string' },
        productSlug: {
          type: 'string',
          description: `Catalog product slug`
        },
        productName: {
          type: 'string',
          description: `Product name at purchase time`
        },
        unitPriceCents: {
          type: 'number',
          description: `Unit price in euro cents at purchase time`
        },
        quantity: {
          type: 'number',
          description: `The quantity of the OrderItem.`
        },
        orderId: {
          type: 'string',
          description: `Owning order`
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
