/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/interface.ejs */
// @c4-id: a440db80-4115-1c49-6d8f-12b3d1ab32e3 (dto)
// <custom:imports>
import { DateRange, DateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * A cart line sent by the storefront: product slug and quantity. Prices are never sent.
 */
export interface OrderLineInput {
  /**
   * Catalog product slug
   */
  productSlug: string;
  /**
   * Pieces, 1 to 100
   */
  quantity: number;
  // <custom:interfaceFields>
  // </custom:interfaceFields>
}
