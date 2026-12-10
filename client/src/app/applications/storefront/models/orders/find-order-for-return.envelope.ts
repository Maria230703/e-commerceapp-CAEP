/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/envelope.ejs */
// @c4-id: 247f0441-c7e2-44b8-34fd-ee4280ca85aa (operation)
import { ReturnLookup } from "./return-lookup.dto";
// <custom:imports>
// </custom:imports>
export interface IFindOrderForReturnRequest {
  /**
   * Order number typed by the customer
   */
  orderNumber: string;
  /**
   * Email used for the purchase
   */
  email: string;
}
export interface IFindOrderForReturnResponse {
  /**
   * The order found
   */
  order: ReturnLookup;
}
// <custom:envelope>
// </custom:envelope>
