/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/services/delegate.ejs */
// @c4-id: fc0b5149-33e9-327d-bd03-2a411d121c99 (controller)
import { ensureReflectionTypes } from '@caep/ng-reflection';
import { environment } from 'src/environments/environment';
import { IFindOrderForReturnResponse } from './../../models/orders/find-order-for-return.envelope';
import { ReturnLookup } from './../../models/orders/return-lookup.dto';
// <custom:imports>
import { HttpContext } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BaseProxyDelegates, NO_DATA_CONTEXT_ATTACH } from '@caep/ng-core';
import { lastValueFrom } from 'rxjs';
// </custom:imports>
@Injectable({ providedIn: 'any' })
export class ReturnDelegates extends BaseProxyDelegates {
  // <custom:fields>
  // </custom:fields>
  public constructor() {
    super();
    this.setBaseUrl(`${environment.api}/api/eshop/store/orders/return`);
    ensureReflectionTypes([ReturnLookup]);
    // <custom:constructor>
    // </custom:constructor>
  }
  /**
   * Looks up an order for a return. A POST so that number and email travel in the body, never in the URL; changes nothing.
   */
  public findOrderForReturn(orderNumber: string, email: string) {
    return this.http.post<IFindOrderForReturnResponse>(
      `${this.getBaseUrl()}/findOrderForReturn`,
      { orderNumber, email }
    );
  }
  /**
   * Looks up an order for a return. A POST so that number and email travel in the body, never in the URL; changes nothing. async
   */
  public findOrderForReturnAsync(orderNumber: string, email: string) {
    return lastValueFrom(this.findOrderForReturn(orderNumber, email));
  }
  // <custom:methods>
  // </custom:methods>
}
