/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/enum.ejs */
// @c4-id: 2277b0f9-48c0-acd2-968a-fb4b502707c5 (enum)
import { defineEnum } from '@caep/common';
/**
 * The values of PaymentMethod.
 */
export enum PaymentMethod {
  /**
   * Card
   */
  Card,
  /**
   * Paypal
   */
  Paypal,
  /**
   * BankTransfer
   */
  BankTransfer,
}
/**
 * Descriptor of PaymentMethod: every representation its members take across the stack.
 */
export const PaymentMethodEnum = defineEnum(PaymentMethod, {
  name: 'PaymentMethod',
  members: [
    { key: 'Card', value: 0, graphQL: 'CARD', i18nKey: 'enums.PaymentMethod.Card' },
    { key: 'Paypal', value: 1, graphQL: 'PAYPAL', i18nKey: 'enums.PaymentMethod.Paypal' },
    { key: 'BankTransfer', value: 2, graphQL: 'BANK_TRANSFER', i18nKey: 'enums.PaymentMethod.BankTransfer' },
  ]
});
