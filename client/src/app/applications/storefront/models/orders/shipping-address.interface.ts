/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/interface.ejs */
// @c4-id: 5e8b2d20-c45c-6ea0-d549-777642f05c21 (dto)
// <custom:imports>
import { DateRange, DateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * Shipping and contact data entered at checkout.
 */
export interface ShippingAddress {
  /**
   * First name
   */
  name: string;
  /**
   * Surname
   */
  surname: string;
  /**
   * Street address
   */
  address: string;
  /**
   * Italian postal code, 5 digits
   */
  postalCode: string;
  /**
   * City
   */
  city: string;
  /**
   * European international prefix, e.g. +39
   */
  phonePrefix: string;
  /**
   * Phone number, 6 to 15 digits
   */
  phone: string;
  /**
   * Email address
   */
  email: string;
  // <custom:interfaceFields>
  // </custom:interfaceFields>
}
