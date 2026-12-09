/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: c02b6fd7-7438-0629-824c-4ebe45f2acc7 (dto)
import { AppValidators } from 'src/app/app.validators';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * Amounts of a cart in euro cents, with free-shipping progress and coupon outcome.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.Quote, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.Quote',
  keys: []
})
export class Quote extends BaseEntity<undefined> {
  /**
   * Sum of lines
   */
  @JsonIgnore() private _subtotalCents?: number;
  /**
   * 4,90 euro below 79,00 subtotal, else 0
   */
  @JsonIgnore() private _shippingCents?: number;
  /**
   * Coupon discount
   */
  @JsonIgnore() private _discountCents?: number;
  /**
   * subtotal + shipping - discount
   */
  @JsonIgnore() private _totalCents?: number;
  /**
   * Cents missing to free shipping, 0 when unlocked
   */
  @JsonIgnore() private _freeShippingRemainingCents?: number;
  /**
   * Whether the coupon was accepted
   */
  @JsonIgnore() private _couponApplied?: boolean;
  /**
   * Reason when a coupon was refused
   */
  @JsonIgnore() private _couponMessage?: string;
  // <custom:fields>
  // </custom:fields>
  /**
   * Sum of lines
   */
  @Enumerable()
  public get subtotalCents(): number { return this.getProperty('subtotalCents'); }
  public set subtotalCents(value: number) { this.setProperty('subtotalCents', value); }
  /**
   * 4,90 euro below 79,00 subtotal, else 0
   */
  @Enumerable()
  public get shippingCents(): number { return this.getProperty('shippingCents'); }
  public set shippingCents(value: number) { this.setProperty('shippingCents', value); }
  /**
   * Coupon discount
   */
  @Enumerable()
  public get discountCents(): number { return this.getProperty('discountCents'); }
  public set discountCents(value: number) { this.setProperty('discountCents', value); }
  /**
   * subtotal + shipping - discount
   */
  @Enumerable()
  public get totalCents(): number { return this.getProperty('totalCents'); }
  public set totalCents(value: number) { this.setProperty('totalCents', value); }
  /**
   * Cents missing to free shipping, 0 when unlocked
   */
  @Enumerable()
  public get freeShippingRemainingCents(): number { return this.getProperty('freeShippingRemainingCents'); }
  public set freeShippingRemainingCents(value: number) { this.setProperty('freeShippingRemainingCents', value); }
  /**
   * Whether the coupon was accepted
   */
  @Enumerable()
  public get couponApplied(): boolean { return this.getProperty('couponApplied'); }
  public set couponApplied(value: boolean) { this.setProperty('couponApplied', value); }
  /**
   * Reason when a coupon was refused
   */
  @Enumerable()
  public get couponMessage(): string { return this.getProperty('couponMessage'); }
  public set couponMessage(value: string) { this.setProperty('couponMessage', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<Quote>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  // <custom:methods>
  // </custom:methods>
}
