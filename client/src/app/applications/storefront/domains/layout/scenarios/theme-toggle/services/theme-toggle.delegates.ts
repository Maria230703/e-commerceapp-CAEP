/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: 75101dd6-c4d3-a753-ec5f-1ca3a2aa4626 (scenario)
import { LayoutDelegatesService } from '../../../services/layout.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the ThemeToggle scenario
 */
@Injectable()
export class ThemeToggleDelegatesService extends LayoutDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/theme-toggle', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
