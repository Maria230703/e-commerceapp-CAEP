/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: aa2af15f-14be-a017-2d5f-f31066e907c4 (dto)
import { AppValidators } from 'src/app/app.validators';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * Outcome of validating a coupon code against a subtotal.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.CouponCheck, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.CouponCheck',
  keys: []
})
export class CouponCheck extends BaseEntity<undefined> {
  /**
   * Whether the coupon can be applied
   */
  @JsonIgnore() private _valid?: boolean;
  /**
   * Italian reason when not valid
   */
  @JsonIgnore() private _message?: string;
  // <custom:fields>
  // </custom:fields>
  /**
   * Whether the coupon can be applied
   */
  @Enumerable()
  public get valid(): boolean { return this.getProperty('valid'); }
  public set valid(value: boolean) { this.setProperty('valid', value); }
  /**
   * Italian reason when not valid
   */
  @Enumerable()
  public get message(): string { return this.getProperty('message'); }
  public set message(value: string) { this.setProperty('message', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<CouponCheck>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  // <custom:methods>
  // </custom:methods>
}
