/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/interface.ejs */
// @c4-id: c02b6fd7-7438-0629-824c-4ebe45f2acc7 (dto)
// <custom:imports>
import { DateRange, DateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * Amounts of a cart in euro cents, with free-shipping progress and coupon outcome.
 */
export interface Quote {
  /**
   * Sum of lines
   */
  subtotalCents: number;
  /**
   * 4,90 euro below 79,00 subtotal, else 0
   */
  shippingCents: number;
  /**
   * Coupon discount
   */
  discountCents: number;
  /**
   * subtotal + shipping - discount
   */
  totalCents: number;
  /**
   * Cents missing to free shipping, 0 when unlocked
   */
  freeShippingRemainingCents: number;
  /**
   * Whether the coupon was accepted
   */
  couponApplied: boolean;
  /**
   * Reason when a coupon was refused
   */
  couponMessage?: string;
  // <custom:interfaceFields>
  // </custom:interfaceFields>
}
