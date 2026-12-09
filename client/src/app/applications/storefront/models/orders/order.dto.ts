/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: cee19cd2-eb3d-2caa-a59c-85889db1f912 (dto)
import { JsonEnum } from '@caep/reflection';
import { AppValidators } from 'src/app/app.validators';
import { OrderStatus, OrderStatusEnum } from './order-status.enum';
import { PaymentMethod, PaymentMethodEnum } from './payment-method.enum';
import { OrderItem } from './order-item.dto';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * A placed order: shipping data, payment method, amounts in euro cents, status and lines. No card data is ever stored.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.Order, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.Order',
  keys: ['id']
})
export class Order extends BaseEntity {
  /**
   * Order number ORD-YYYYMMDD-XXXXXXXX
   */
  @JsonIgnore() private _number?: string;
  /**
   * The status of the Order.
   */
  @JsonIgnore() private _status?: OrderStatus;
  /**
   * The paymentMethod of the Order.
   */
  @JsonIgnore() private _paymentMethod?: PaymentMethod;
  /**
   * The couponCode of the Order.
   */
  @JsonIgnore() private _couponCode?: string;
  /**
   * The discountCents of the Order.
   */
  @JsonIgnore() private _discountCents?: number;
  /**
   * The subtotalCents of the Order.
   */
  @JsonIgnore() private _subtotalCents?: number;
  /**
   * The shippingCents of the Order.
   */
  @JsonIgnore() private _shippingCents?: number;
  /**
   * The totalCents of the Order.
   */
  @JsonIgnore() private _totalCents?: number;
  /**
   * Customer first name
   */
  @JsonIgnore() private _name?: string;
  /**
   * The surname of the Order.
   */
  @JsonIgnore() private _surname?: string;
  /**
   * Street address
   */
  @JsonIgnore() private _address?: string;
  /**
   * The postalCode of the Order.
   */
  @JsonIgnore() private _postalCode?: string;
  /**
   * The city of the Order.
   */
  @JsonIgnore() private _city?: string;
  /**
   * The phonePrefix of the Order.
   */
  @JsonIgnore() private _phonePrefix?: string;
  /**
   * The phone of the Order.
   */
  @JsonIgnore() private _phone?: string;
  /**
   * The email of the Order.
   */
  @JsonIgnore() private _email?: string;
  /**
   * The order lines
   */
  @JsonIgnore() private _items?: OrderItem[];
  // <custom:fields>
  // </custom:fields>
  /**
   * Order number ORD-YYYYMMDD-XXXXXXXX
   */
  @Enumerable()
  public get number(): string { return this.getProperty('number'); }
  public set number(value: string) { this.setProperty('number', value); }
  /**
   * The status of the Order.
   */
  @Enumerable()
  @JsonEnum(OrderStatusEnum)
  public get status(): OrderStatus { return this.getProperty('status'); }
  public set status(value: OrderStatus) { this.setProperty('status', value); }
  /**
   * The paymentMethod of the Order.
   */
  @Enumerable()
  @JsonEnum(PaymentMethodEnum)
  public get paymentMethod(): PaymentMethod { return this.getProperty('paymentMethod'); }
  public set paymentMethod(value: PaymentMethod) { this.setProperty('paymentMethod', value); }
  /**
   * The couponCode of the Order.
   */
  @Enumerable()
  public get couponCode(): string { return this.getProperty('couponCode'); }
  public set couponCode(value: string) { this.setProperty('couponCode', value); }
  /**
   * The discountCents of the Order.
   */
  @Enumerable()
  public get discountCents(): number { return this.getProperty('discountCents'); }
  public set discountCents(value: number) { this.setProperty('discountCents', value); }
  /**
   * The subtotalCents of the Order.
   */
  @Enumerable()
  public get subtotalCents(): number { return this.getProperty('subtotalCents'); }
  public set subtotalCents(value: number) { this.setProperty('subtotalCents', value); }
  /**
   * The shippingCents of the Order.
   */
  @Enumerable()
  public get shippingCents(): number { return this.getProperty('shippingCents'); }
  public set shippingCents(value: number) { this.setProperty('shippingCents', value); }
  /**
   * The totalCents of the Order.
   */
  @Enumerable()
  public get totalCents(): number { return this.getProperty('totalCents'); }
  public set totalCents(value: number) { this.setProperty('totalCents', value); }
  /**
   * Customer first name
   */
  @Enumerable()
  public get name(): string { return this.getProperty('name'); }
  public set name(value: string) { this.setProperty('name', value); }
  /**
   * The surname of the Order.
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
   * The postalCode of the Order.
   */
  @Enumerable()
  public get postalCode(): string { return this.getProperty('postalCode'); }
  public set postalCode(value: string) { this.setProperty('postalCode', value); }
  /**
   * The city of the Order.
   */
  @Enumerable()
  public get city(): string { return this.getProperty('city'); }
  public set city(value: string) { this.setProperty('city', value); }
  /**
   * The phonePrefix of the Order.
   */
  @Enumerable()
  public get phonePrefix(): string { return this.getProperty('phonePrefix'); }
  public set phonePrefix(value: string) { this.setProperty('phonePrefix', value); }
  /**
   * The phone of the Order.
   */
  @Enumerable()
  public get phone(): string { return this.getProperty('phone'); }
  public set phone(value: string) { this.setProperty('phone', value); }
  /**
   * The email of the Order.
   */
  @Enumerable()
  public get email(): string { return this.getProperty('email'); }
  public set email(value: string) { this.setProperty('email', value); }
  /**
   * The order lines
   */
  @Enumerable()
  public get items(): OrderItem[] { return this.getProperty('items'); }
  public set items(value: OrderItem[]) { this.setProperty('items', value); }
  /**
   * Creation date of the entity
   */
  @Enumerable()
  public get createdAt(): Date { return this._createdAt; }
  public set createdAt(value: Date) { if (this.isInitializing) this.setProperty('createdAt', value); }
  /**
   * Last update date of the entity
   */
  @Enumerable()
  public get updatedAt(): Date { return this._updatedAt; }
  public set updatedAt(value: Date) { if (this.isInitializing) this.setProperty('updatedAt', value); }
  /**
   * Current version (increments after each change)
   */
  @Enumerable()
  public get entityVersion(): number { return this._entityVersion; }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<Order>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  public static getSchema(): any {
    const schema = {
      $schema: 'http://json-schema.org/draft-07/schema#',
      title: 'Order',
      name: 'Order',
      type: 'object',
      properties: {
        id: { type: 'string' },
        number: {
          type: 'string',
          description: `Order number ORD-YYYYMMDD-XXXXXXXX`
        },
        couponCode: {
          type: 'string',
          description: `The couponCode of the Order.`
        },
        discountCents: {
          type: 'number',
          description: `The discountCents of the Order.`
        },
        subtotalCents: {
          type: 'number',
          description: `The subtotalCents of the Order.`
        },
        shippingCents: {
          type: 'number',
          description: `The shippingCents of the Order.`
        },
        totalCents: {
          type: 'number',
          description: `The totalCents of the Order.`
        },
        name: {
          type: 'string',
          description: `Customer first name`
        },
        surname: {
          type: 'string',
          description: `The surname of the Order.`
        },
        address: {
          type: 'string',
          description: `Street address`
        },
        postalCode: {
          type: 'string',
          description: `The postalCode of the Order.`
        },
        city: {
          type: 'string',
          description: `The city of the Order.`
        },
        phonePrefix: {
          type: 'string',
          description: `The phonePrefix of the Order.`
        },
        phone: {
          type: 'string',
          description: `The phone of the Order.`
        },
        email: {
          type: 'string',
          description: `The email of the Order.`
        },
        createdAt: {
          type: 'date',
          description: `Creation date of the entity`
        },
        updatedAt: {
          type: 'date',
          description: `Last update date of the entity`
        },
        entityVersion: {
          type: 'number',
          description: `Current version (increments after each change)`
        },
        status: {
          type: 'number',
          enum: [0, 1],
          description: `The status of the Order.`
        },
        paymentMethod: {
          type: 'number',
          enum: [0, 1, 2],
          description: `The paymentMethod of the Order.`
        },
        items: {
          type: 'array',
          items: OrderItem.getSchema(),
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
