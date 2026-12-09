/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: a440db80-4115-1c49-6d8f-12b3d1ab32e3 (dto)
import { AppValidators } from 'src/app/app.validators';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * A cart line sent by the storefront: product slug and quantity. Prices are never sent.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.OrderLineInput, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.OrderLineInput',
  keys: []
})
export class OrderLineInput extends BaseEntity<undefined> {
  /**
   * Catalog product slug
   */
  @JsonIgnore() private _productSlug?: string;
  /**
   * Pieces, 1 to 100
   */
  @JsonIgnore() private _quantity?: number;
  // <custom:fields>
  // </custom:fields>
  /**
   * Catalog product slug
   */
  @Enumerable()
  public get productSlug(): string { return this.getProperty('productSlug'); }
  public set productSlug(value: string) { this.setProperty('productSlug', value); }
  /**
   * Pieces, 1 to 100
   */
  @Enumerable()
  public get quantity(): number { return this.getProperty('quantity'); }
  public set quantity(value: number) { this.setProperty('quantity', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<OrderLineInput>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  // <custom:methods>
  // </custom:methods>
}
