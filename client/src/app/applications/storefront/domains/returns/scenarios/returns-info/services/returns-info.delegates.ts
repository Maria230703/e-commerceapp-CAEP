/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: f26cdd57-7702-27f0-4bbe-84be19eb550b (scenario)
import { ReturnsDelegatesService } from '../../../services/returns.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the ReturnsInfo scenario
 */
@Injectable()
export class ReturnsInfoDelegatesService extends ReturnsDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/returns-info', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
