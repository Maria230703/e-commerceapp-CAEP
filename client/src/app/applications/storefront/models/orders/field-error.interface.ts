/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/interface.ejs */
// @c4-id: d0859e38-ec3c-66e3-7e52-092281c61ed8 (dto)
// <custom:imports>
import { DateRange, DateOnly } from '@caep/data-structures';
// </custom:imports>
/**
 * A validation message tied to one input field.
 */
export interface FieldError {
  /**
   * Field name
   */
  field: string;
  /**
   * Italian message
   */
  message: string;
  // <custom:interfaceFields>
  // </custom:interfaceFields>
}
