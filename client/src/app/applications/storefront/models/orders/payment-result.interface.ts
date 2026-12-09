/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/interface.ejs */
// @c4-id: 2236ecb9-fee6-836a-ae13-e8092ff6c6bc (dto)
// <custom:imports>
import { DateRange, DateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * Outcome of the simulated card authorization.
 */
export interface PaymentResult {
  /**
   * Whether the payment is approved
   */
  approved: boolean;
  /**
   * Italian reason when refused
   */
  message?: string;
  // <custom:interfaceFields>
  // </custom:interfaceFields>
}
