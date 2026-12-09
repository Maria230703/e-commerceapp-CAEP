/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/services/delegate.ejs */
// @c4-id: 5244153f-7d4f-60ed-81d7-a8302aba2c3e (controller)
import { ensureReflectionTypes } from '@caep/ng-reflection';
import { environment } from 'src/environments/environment';
import { IGetCouponInfoResponse } from './../../models/orders/get-coupon-info.envelope';
import { IPlaceOrderResponse } from './../../models/orders/place-order.envelope';
import { IQuoteOrderResponse } from './../../models/orders/quote-order.envelope';
import { CouponInfo } from './../../models/orders/coupon-info.dto';
import { OrderLineInput } from './../../models/orders/order-line-input.dto';
import { ShippingAddress } from './../../models/orders/shipping-address.dto';
import { PaymentMethod } from './../../models/orders/payment-method.enum';
import { CardDetails } from './../../models/orders/card-details.dto';
import { OrderConfirmation } from './../../models/orders/order-confirmation.dto';
import { Quote } from './../../models/orders/quote.dto';
// <custom:imports>
import { HttpContext } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BaseProxyDelegates, NO_DATA_CONTEXT_ATTACH } from '@caep/ng-core';
import { lastValueFrom } from 'rxjs';
// </custom:imports>
@Injectable({ providedIn: 'any' })
export class OrderDelegates extends BaseProxyDelegates {
  // <custom:fields>
  // </custom:fields>
  public constructor() {
    super();
    this.setBaseUrl(`${environment.api}/api/eshop/store/orders/order`);
    ensureReflectionTypes([CouponInfo,
      OrderLineInput,
      ShippingAddress,
      PaymentMethod,
      CardDetails,
      OrderConfirmation,
      Quote]);
    // <custom:constructor>
    // </custom:constructor>
  }
  /**
   * Reads the advertised coupon shown in the top bar.
   */
  public getCouponInfo() {
    return this.http.get<IGetCouponInfoResponse>(
      `${this.getBaseUrl()}/getCouponInfo`
    );
  }
  /**
   * Reads the advertised coupon shown in the top bar. async
   */
  public getCouponInfoAsync() {
    return lastValueFrom(this.getCouponInfo());
  }
  /**
   * Places an order and returns its confirmation; 400 with field errors, refused coupon or refused payment.
   */
  public placeOrder(lines: OrderLineInput[],
    address: ShippingAddress,
    paymentMethod: PaymentMethod,
    couponCode?: string,
    card?: CardDetails) {
    return this.http.post<IPlaceOrderResponse>(
      `${this.getBaseUrl()}/placeOrder`,
      { lines, address, paymentMethod, couponCode, card }
    );
  }
  /**
   * Places an order and returns its confirmation; 400 with field errors, refused coupon or refused payment. async
   */
  public placeOrderAsync(lines: OrderLineInput[],
    address: ShippingAddress,
    paymentMethod: PaymentMethod,
    couponCode?: string,
    card?: CardDetails) {
    return lastValueFrom(this.placeOrder(lines, address, paymentMethod, couponCode, card));
  }
  /**
   * Prices a cart without side effects.
   */
  public quoteOrder(lines: OrderLineInput[], couponCode?: string) {
    return this.http.post<IQuoteOrderResponse>(
      `${this.getBaseUrl()}/quoteOrder`,
      { lines, couponCode }
    );
  }
  /**
   * Prices a cart without side effects. async
   */
  public quoteOrderAsync(lines: OrderLineInput[], couponCode?: string) {
    return lastValueFrom(this.quoteOrder(lines, couponCode));
  }
  // <custom:methods>
  // </custom:methods>
}
