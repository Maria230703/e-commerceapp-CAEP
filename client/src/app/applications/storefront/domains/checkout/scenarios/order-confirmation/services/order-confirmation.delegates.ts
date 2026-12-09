/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: dda68ea8-1b8d-bab5-b1da-3abc1ba97889 (scenario)
import { CheckoutDelegatesService } from '../../../services/checkout.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the OrderConfirmation scenario
 */
@Injectable()
export class OrderConfirmationDelegatesService extends CheckoutDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/order-confirmation', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
