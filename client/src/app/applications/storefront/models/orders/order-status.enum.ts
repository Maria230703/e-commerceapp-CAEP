/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/models/enum.ejs */
// @c4-id: c1684af2-9eb7-58f7-3b27-e870abc1747b (enum)
import { defineEnum } from '@caep/common';
/**
 * The values of OrderStatus.
 */
export enum OrderStatus {
  /**
   * Confirmed
   */
  Confirmed,
  /**
   * AwaitingPayment
   */
  AwaitingPayment,
}
/**
 * Descriptor of OrderStatus: every representation its members take across the stack.
 */
export const OrderStatusEnum = defineEnum(OrderStatus, {
  name: 'OrderStatus',
  members: [
    { key: 'Confirmed', value: 0, graphQL: 'CONFIRMED', i18nKey: 'enums.OrderStatus.Confirmed' },
    { key: 'AwaitingPayment', value: 1, graphQL: 'AWAITING_PAYMENT', i18nKey: 'enums.OrderStatus.AwaitingPayment' },
  ]
});
