/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/delegates.ejs */
// @c4-id: eae309a5-28b6-9daf-c534-25d2b91bfa0d (domain)
import { StorefrontDelegatesService } from '../../../services/storefront.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the Cart domain
 */
@Injectable()
export class CartDelegatesService extends StorefrontDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/cart', 'domain');
  }
  // <custom:methods>
  // </custom:methods>
}
