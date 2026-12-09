/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/interface.ejs */
// @c4-id: d5bf9732-04cf-9685-01cc-cb5d07ead6ee (dto)
// <custom:imports>
import { DateRange, DateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * The single coupon the site knows: code, percentage and minimum subtotal.
 */
export interface CouponInfo {
  /**
   * Coupon code
   */
  code: string;
  /**
   * Percentage off the subtotal
   */
  discountPercent: number;
  /**
   * Subtotal must be strictly greater than this
   */
  minimumSubtotalCents: number;
  // <custom:interfaceFields>
  // </custom:interfaceFields>
}
