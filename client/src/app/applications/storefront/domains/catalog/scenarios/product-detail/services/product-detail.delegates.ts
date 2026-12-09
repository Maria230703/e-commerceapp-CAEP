/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: 7fc46fb7-9952-0257-efac-d28eb6ee69c4 (scenario)
import { CatalogDelegatesService } from '../../../services/catalog.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the ProductDetail scenario
 */
@Injectable()
export class ProductDetailDelegatesService extends CatalogDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/product-detail', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
