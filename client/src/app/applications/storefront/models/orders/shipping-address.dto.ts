/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: 5e8b2d20-c45c-6ea0-d549-777642f05c21 (dto)
import { AppValidators } from 'src/app/app.validators';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * Shipping and contact data entered at checkout.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.ShippingAddress, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.ShippingAddress',
  keys: []
})
export class ShippingAddress extends BaseEntity<undefined> {
  /**
   * First name
   */
  @JsonIgnore() private _name?: string;
  /**
   * Surname
   */
  @JsonIgnore() private _surname?: string;
  /**
   * Street address
   */
  @JsonIgnore() private _address?: string;
  /**
   * Italian postal code, 5 digits
   */
  @JsonIgnore() private _postalCode?: string;
  /**
   * City
   */
  @JsonIgnore() private _city?: string;
  /**
   * European international prefix, e.g. +39
   */
  @JsonIgnore() private _phonePrefix?: string;
  /**
   * Phone number, 6 to 15 digits
   */
  @JsonIgnore() private _phone?: string;
  /**
   * Email address
   */
  @JsonIgnore() private _email?: string;
  // <custom:fields>
  // </custom:fields>
  /**
   * First name
   */
  @Enumerable()
  public get name(): string { return this.getProperty('name'); }
  public set name(value: string) { this.setProperty('name', value); }
  /**
   * Surname
   */
  @Enumerable()
  public get surname(): string { return this.getProperty('surname'); }
  public set surname(value: string) { this.setProperty('surname', value); }
  /**
   * Street address
   */
  @Enumerable()
  public get address(): string { return this.getProperty('address'); }
  public set address(value: string) { this.setProperty('address', value); }
  /**
   * Italian postal code, 5 digits
   */
  @Enumerable()
  public get postalCode(): string { return this.getProperty('postalCode'); }
  public set postalCode(value: string) { this.setProperty('postalCode', value); }
  /**
   * City
   */
  @Enumerable()
  public get city(): string { return this.getProperty('city'); }
  public set city(value: string) { this.setProperty('city', value); }
  /**
   * European international prefix, e.g. +39
   */
  @Enumerable()
  public get phonePrefix(): string { return this.getProperty('phonePrefix'); }
  public set phonePrefix(value: string) { this.setProperty('phonePrefix', value); }
  /**
   * Phone number, 6 to 15 digits
   */
  @Enumerable()
  public get phone(): string { return this.getProperty('phone'); }
  public set phone(value: string) { this.setProperty('phone', value); }
  /**
   * Email address
   */
  @Enumerable()
  public get email(): string { return this.getProperty('email'); }
  public set email(value: string) { this.setProperty('email', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<ShippingAddress>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  // <custom:methods>
  // </custom:methods>
}
