/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/envelope.ejs */
// @c4-id: 558ab4dd-7f6e-d8e0-43e3-7a432ecf865d (operation)
import { OrderLineInput } from "./order-line-input.dto";
import { Quote } from "./quote.dto";
// <custom:imports>
// </custom:imports>
export interface IQuoteOrderRequest {
  /**
   * Cart lines
   */
  lines: OrderLineInput[];
  /**
   * Coupon typed by the customer
   */
  couponCode?: string;
}
export interface IQuoteOrderResponse {
  /**
   * Amounts in cents
   */
  quote: Quote;
}
// <custom:envelope>
// </custom:envelope>
