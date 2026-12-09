/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: 2236ecb9-fee6-836a-ae13-e8092ff6c6bc (dto)
import { AppValidators } from 'src/app/app.validators';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * Outcome of the simulated card authorization.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.PaymentResult, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.PaymentResult',
  keys: []
})
export class PaymentResult extends BaseEntity<undefined> {
  /**
   * Whether the payment is approved
   */
  @JsonIgnore() private _approved?: boolean;
  /**
   * Italian reason when refused
   */
  @JsonIgnore() private _message?: string;
  // <custom:fields>
  // </custom:fields>
  /**
   * Whether the payment is approved
   */
  @Enumerable()
  public get approved(): boolean { return this.getProperty('approved'); }
  public set approved(value: boolean) { this.setProperty('approved', value); }
  /**
   * Italian reason when refused
   */
  @Enumerable()
  public get message(): string { return this.getProperty('message'); }
  public set message(value: string) { this.setProperty('message', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<PaymentResult>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  // <custom:methods>
  // </custom:methods>
}
