/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: 13cba259-fb5d-4e8c-472e-cbf3bc4936db (scenario)
import { ReturnsDelegatesService } from '../../../services/returns.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
import { ReturnDelegates } from 'src/app/applications/storefront/services/orders/return.delegates';
// </custom:imports>
/**
 * Base Delegates service for the ReturnRequest scenario
 */
@Injectable()
export class ReturnRequestDelegatesService extends ReturnsDelegatesService {
  // <custom:properties>
  /** Orders service client: the order lookup of a return. */
  public returns = inject(ReturnDelegates);
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/return-request', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
