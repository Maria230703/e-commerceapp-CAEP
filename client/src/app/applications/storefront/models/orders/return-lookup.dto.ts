/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: 8e15d651-fa94-b03e-34b4-27ff0e081fa5 (dto)
import { JsonEnum } from '@caep/reflection';
import { AppValidators } from 'src/app/app.validators';
import { OrderStatus, OrderStatusEnum } from './order-status.enum';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * What the return form needs about an order found by number and email: its number and status, and whether a return can be requested. No address, phone, name or email.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.ReturnLookup, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.ReturnLookup',
  keys: []
})
export class ReturnLookup extends BaseEntity<undefined> {
  /**
   * Order number
   */
  @JsonIgnore() private _number?: string;
  /**
   * Current order status
   */
  @JsonIgnore() private _status?: OrderStatus;
  /**
   * True when a return can be requested now
   */
  @JsonIgnore() private _eligible?: boolean;
  /**
   * expired (more than 14 days after the order date) or unpaid (awaiting payment); empty when eligible
   */
  @JsonIgnore() private _ineligibleReason?: string;
  // <custom:fields>
  // </custom:fields>
  /**
   * Order number
   */
  @Enumerable()
  public get number(): string { return this.getProperty('number'); }
  public set number(value: string) { this.setProperty('number', value); }
  /**
   * Current order status
   */
  @Enumerable()
  @JsonEnum(OrderStatusEnum)
  public get status(): OrderStatus { return this.getProperty('status'); }
  public set status(value: OrderStatus) { this.setProperty('status', value); }
  /**
   * True when a return can be requested now
   */
  @Enumerable()
  public get eligible(): boolean { return this.getProperty('eligible'); }
  public set eligible(value: boolean) { this.setProperty('eligible', value); }
  /**
   * expired (more than 14 days after the order date) or unpaid (awaiting payment); empty when eligible
   */
  @Enumerable()
  public get ineligibleReason(): string { return this.getProperty('ineligibleReason'); }
  public set ineligibleReason(value: string) { this.setProperty('ineligibleReason', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<ReturnLookup>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  public static getSchema(): any {
    const schema = {
      $schema: 'http://json-schema.org/draft-07/schema#',
      title: 'ReturnLookup',
      name: 'ReturnLookup',
      type: 'object',
      properties: {
        number: {
          type: 'string',
          description: `Order number`
        },
        eligible: {
          type: 'boolean',
          description: `True when a return can be requested now`
        },
        ineligibleReason: {
          type: 'string',
          description: `expired (more than 14 days after the order date) or unpaid (awaiting payment); empty when eligible`
        },
        status: {
          type: 'number',
          enum: [0, 1],
          description: `Current order status`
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
