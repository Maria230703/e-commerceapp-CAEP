/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/interface.ejs */
// @c4-id: aa2af15f-14be-a017-2d5f-f31066e907c4 (dto)
// <custom:imports>
import { DateRange, DateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * Outcome of validating a coupon code against a subtotal.
 */
export interface CouponCheck {
  /**
   * Whether the coupon can be applied
   */
  valid: boolean;
  /**
   * Italian reason when not valid
   */
  message?: string;
  // <custom:interfaceFields>
  // </custom:interfaceFields>
}
