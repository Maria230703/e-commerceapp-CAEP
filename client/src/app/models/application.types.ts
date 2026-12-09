/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/application.types.ejs */
// @c4-id: 08187148-a2fc-d37f-f2ea-005c29b1865d (web-application)
// <custom:imports>
// </custom:imports>
/**
 * Message type
 */
export declare type ApplicationMessage = {
  /**
   * Defines if message is closable
   */
  closable?: boolean;
  /**
   * Defines the message key for scoping
   */
  key?: string;
  /**
   * Message to show
   */
  message: string;
  /**
   * Severity of the message
   */
  mode: ApplicationMessageMode;
  /**
   * Title of the message
   */
  title: string;
  // <custom:fields>
  // </custom:fields>
};
/**
 * Message severity types
 */
export declare type ApplicationMessageMode = 'info'
  | 'success'
  | 'warn'
  | 'error'
  | 'secondary'
  | 'contrast'
  // <custom:modes>
  // </custom:modes>
  | undefined;
// <custom:types>
// </custom:types>
