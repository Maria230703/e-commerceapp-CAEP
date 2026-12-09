/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/envelope.ejs */
// @c4-id: db27d9d7-660f-1d15-6e77-ee1e4d18235e (operation)
import { CardDetails } from "./card-details.dto";
import { OrderConfirmation } from "./order-confirmation.dto";
import { OrderLineInput } from "./order-line-input.dto";
import { ShippingAddress } from "./shipping-address.dto";
import { PaymentMethod } from "./payment-method.enum";
// <custom:imports>
// </custom:imports>
export interface IPlaceOrderRequest {
  /**
   * Cart lines
   */
  lines: OrderLineInput[];
  /**
   * Shipping data
   */
  address: ShippingAddress;
  /**
   * Chosen method
   */
  paymentMethod: PaymentMethod;
  /**
   * Coupon typed by the customer
   */
  couponCode?: string;
  /**
   * Required when the method is Card
   */
  card?: CardDetails;
}
export interface IPlaceOrderResponse {
  /**
   * Outcome
   */
  confirmation: OrderConfirmation;
}
// <custom:envelope>
// </custom:envelope>
