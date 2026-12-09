/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/interface.ejs */
// @c4-id: ad49b126-06ee-1155-dad2-01d7e9855473 (dto)
import { OrderStatus } from './order-status.enum';
import { PaymentMethod } from './payment-method.enum';
// <custom:imports>
import { DateRange, DateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * What the customer sees after placing an order: number, status, amount and, for bank transfer, the test IBAN and reference.
 */
export interface OrderConfirmation {
  /**
   * Order number
   */
  number: string;
  /**
   * Confirmed or AwaitingPayment
   */
  status: OrderStatus;
  /**
   * Chosen method
   */
  paymentMethod: PaymentMethod;
  /**
   * Amount charged or due
   */
  totalCents: number;
  /**
   * Test IBAN, bank transfer only
   */
  bankTransferIban?: string;
  /**
   * Payment reference with the order number, bank transfer only
   */
  bankTransferReference?: string;
  // <custom:interfaceFields>
  // </custom:interfaceFields>
}
