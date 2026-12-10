/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/delegates.ejs */
// @c4-id: 9d3405d9-6091-b14e-dc36-d3c2f62c5199 (domain)
import { StorefrontDelegatesService } from '../../../services/storefront.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the Returns domain
 */
@Injectable()
export class ReturnsDelegatesService extends StorefrontDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/returns', 'domain');
  }
  // <custom:methods>
  // </custom:methods>
}
