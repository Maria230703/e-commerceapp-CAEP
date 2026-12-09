/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/delegates.ejs */
// @c4-id: 13d4d975-d0bd-b603-0054-235caf4c61f0 (domain)
import { StorefrontDelegatesService } from '../../../services/storefront.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the Checkout domain
 */
@Injectable()
export class CheckoutDelegatesService extends StorefrontDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/checkout', 'domain');
  }
  // <custom:methods>
  // </custom:methods>
}
