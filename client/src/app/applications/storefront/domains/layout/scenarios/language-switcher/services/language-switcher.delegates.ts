/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: 4dc026ed-b582-bbd1-cfac-167b7b6b6c6b (scenario)
import { LayoutDelegatesService } from '../../../services/layout.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the LanguageSwitcher scenario
 */
@Injectable()
export class LanguageSwitcherDelegatesService extends LayoutDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/language-switcher', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
