/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: 536ad77a-c24a-0c71-efd2-da82ff9bc3b8 (dto)
import { AppValidators } from 'src/app/app.validators';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * Test card data for the simulated payment. Used only to authorize, never stored or logged.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.CardDetails, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.CardDetails',
  keys: []
})
export class CardDetails extends BaseEntity<undefined> {
  /**
   * Card number, spaces allowed
   */
  @JsonIgnore() private _number?: string;
  /**
   * Expiry as MM/YY
   */
  @JsonIgnore() private _expiry?: string;
  /**
   * CVV, 3 or 4 digits
   */
  @JsonIgnore() private _code?: string;
  // <custom:fields>
  // </custom:fields>
  /**
   * Card number, spaces allowed
   */
  @Enumerable()
  public get number(): string { return this.getProperty('number'); }
  public set number(value: string) { this.setProperty('number', value); }
  /**
   * Expiry as MM/YY
   */
  @Enumerable()
  public get expiry(): string { return this.getProperty('expiry'); }
  public set expiry(value: string) { this.setProperty('expiry', value); }
  /**
   * CVV, 3 or 4 digits
   */
  @Enumerable()
  public get code(): string { return this.getProperty('code'); }
  public set code(value: string) { this.setProperty('code', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<CardDetails>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  // <custom:methods>
  // </custom:methods>
}
