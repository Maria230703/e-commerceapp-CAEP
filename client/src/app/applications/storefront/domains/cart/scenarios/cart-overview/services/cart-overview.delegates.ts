/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: ddeb8a31-22d7-3618-42e6-7fd6170ad86b (scenario)
import { CartDelegatesService } from '../../../services/cart.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the CartOverview scenario
 */
@Injectable()
export class CartOverviewDelegatesService extends CartDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/cart-overview', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
