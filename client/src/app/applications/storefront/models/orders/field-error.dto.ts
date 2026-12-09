/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: d0859e38-ec3c-66e3-7e52-092281c61ed8 (dto)
import { AppValidators } from 'src/app/app.validators';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * A validation message tied to one input field.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.FieldError, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.FieldError',
  keys: []
})
export class FieldError extends BaseEntity<undefined> {
  /**
   * Field name
   */
  @JsonIgnore() private _field?: string;
  /**
   * Italian message
   */
  @JsonIgnore() private _message?: string;
  // <custom:fields>
  // </custom:fields>
  /**
   * Field name
   */
  @Enumerable()
  public get field(): string { return this.getProperty('field'); }
  public set field(value: string) { this.setProperty('field', value); }
  /**
   * Italian message
   */
  @Enumerable()
  public get message(): string { return this.getProperty('message'); }
  public set message(value: string) { this.setProperty('message', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<FieldError>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  // <custom:methods>
  // </custom:methods>
}
