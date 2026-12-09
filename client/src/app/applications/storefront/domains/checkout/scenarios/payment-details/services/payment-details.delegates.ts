/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: 0dc967e9-93e4-1643-8b96-8675b53fdd55 (scenario)
import { CheckoutDelegatesService } from '../../../services/checkout.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the PaymentDetails scenario
 */
@Injectable()
export class PaymentDetailsDelegatesService extends CheckoutDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/payment-details', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
