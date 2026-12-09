/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/interface.ejs */
// @c4-id: 536ad77a-c24a-0c71-efd2-da82ff9bc3b8 (dto)
// <custom:imports>
import { DateRange, DateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * Test card data for the simulated payment. Used only to authorize, never stored or logged.
 */
export interface CardDetails {
  /**
   * Card number, spaces allowed
   */
  number: string;
  /**
   * Expiry as MM/YY
   */
  expiry: string;
  /**
   * CVV, 3 or 4 digits
   */
  code: string;
  // <custom:interfaceFields>
  // </custom:interfaceFields>
}
