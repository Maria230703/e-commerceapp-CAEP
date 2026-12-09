/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: d5bf9732-04cf-9685-01cc-cb5d07ead6ee (dto)
import { AppValidators } from 'src/app/app.validators';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * The single coupon the site knows: code, percentage and minimum subtotal.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.CouponInfo, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.CouponInfo',
  keys: []
})
export class CouponInfo extends BaseEntity<undefined> {
  /**
   * Coupon code
   */
  @JsonIgnore() private _code?: string;
  /**
   * Percentage off the subtotal
   */
  @JsonIgnore() private _discountPercent?: number;
  /**
   * Subtotal must be strictly greater than this
   */
  @JsonIgnore() private _minimumSubtotalCents?: number;
  // <custom:fields>
  // </custom:fields>
  /**
   * Coupon code
   */
  @Enumerable()
  public get code(): string { return this.getProperty('code'); }
  public set code(value: string) { this.setProperty('code', value); }
  /**
   * Percentage off the subtotal
   */
  @Enumerable()
  public get discountPercent(): number { return this.getProperty('discountPercent'); }
  public set discountPercent(value: number) { this.setProperty('discountPercent', value); }
  /**
   * Subtotal must be strictly greater than this
   */
  @Enumerable()
  public get minimumSubtotalCents(): number { return this.getProperty('minimumSubtotalCents'); }
  public set minimumSubtotalCents(value: number) { this.setProperty('minimumSubtotalCents', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<CouponInfo>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  // <custom:methods>
  // </custom:methods>
}
