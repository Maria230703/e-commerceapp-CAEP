/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: a840c168-1a05-4dea-ab14-a2197ee5202f (scenario)
import { CatalogDelegatesService } from '../../../services/catalog.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the FrameConfigurator scenario
 */
@Injectable()
export class FrameConfiguratorDelegatesService extends CatalogDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/frame-configurator', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
