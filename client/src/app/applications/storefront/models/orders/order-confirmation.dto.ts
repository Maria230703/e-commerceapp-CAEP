/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/dto.ejs */
// @c4-id: ad49b126-06ee-1155-dad2-01d7e9855473 (dto)
import { JsonEnum } from '@caep/reflection';
import { AppValidators } from 'src/app/app.validators';
import { OrderStatus, OrderStatusEnum } from './order-status.enum';
import { PaymentMethod, PaymentMethodEnum } from './payment-method.enum';
// <custom:imports>
import { Validators } from "@angular/forms";
import { Enumerable, JsonIgnore, JsonObject } from "@caep/reflection";
import { Entity } from "@caep/data-context";
import { BaseEntity } from "@caep/entities";
import { DateRange, DateOnly, toDateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * What the customer sees after placing an order: number, status, amount and, for bank transfer, the test IBAN and reference.
 */
// <custom:decorators>
// </custom:decorators>
@JsonObject({ name: 'EShop.Store.Orders.Dto.OrderConfirmation, EShop.Store.Orders' })
@Entity({
  name: 'EShop.Store.Orders.Dto.OrderConfirmation',
  keys: []
})
export class OrderConfirmation extends BaseEntity<undefined> {
  /**
   * Order number
   */
  @JsonIgnore() private _number?: string;
  /**
   * Confirmed or AwaitingPayment
   */
  @JsonIgnore() private _status?: OrderStatus;
  /**
   * Chosen method
   */
  @JsonIgnore() private _paymentMethod?: PaymentMethod;
  /**
   * Amount charged or due
   */
  @JsonIgnore() private _totalCents?: number;
  /**
   * Test IBAN, bank transfer only
   */
  @JsonIgnore() private _bankTransferIban?: string;
  /**
   * Payment reference with the order number, bank transfer only
   */
  @JsonIgnore() private _bankTransferReference?: string;
  // <custom:fields>
  // </custom:fields>
  /**
   * Order number
   */
  @Enumerable()
  public get number(): string { return this.getProperty('number'); }
  public set number(value: string) { this.setProperty('number', value); }
  /**
   * Confirmed or AwaitingPayment
   */
  @Enumerable()
  @JsonEnum(OrderStatusEnum)
  public get status(): OrderStatus { return this.getProperty('status'); }
  public set status(value: OrderStatus) { this.setProperty('status', value); }
  /**
   * Chosen method
   */
  @Enumerable()
  @JsonEnum(PaymentMethodEnum)
  public get paymentMethod(): PaymentMethod { return this.getProperty('paymentMethod'); }
  public set paymentMethod(value: PaymentMethod) { this.setProperty('paymentMethod', value); }
  /**
   * Amount charged or due
   */
  @Enumerable()
  public get totalCents(): number { return this.getProperty('totalCents'); }
  public set totalCents(value: number) { this.setProperty('totalCents', value); }
  /**
   * Test IBAN, bank transfer only
   */
  @Enumerable()
  public get bankTransferIban(): string { return this.getProperty('bankTransferIban'); }
  public set bankTransferIban(value: string) { this.setProperty('bankTransferIban', value); }
  /**
   * Payment reference with the order number, bank transfer only
   */
  @Enumerable()
  public get bankTransferReference(): string { return this.getProperty('bankTransferReference'); }
  public set bankTransferReference(value: string) { this.setProperty('bankTransferReference', value); }
  // <custom:properties>
  // </custom:properties>
  public constructor(initializer?: Partial<OrderConfirmation>) {
    super(initializer);
    this.initialize(initializer);
    // <custom:constructor>
    // </custom:constructor>
  }
  // <custom:methods>
  // </custom:methods>
}
