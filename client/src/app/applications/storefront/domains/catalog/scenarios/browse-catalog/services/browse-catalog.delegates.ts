/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: fc64e2c7-19aa-903e-9861-c5e37709d392 (scenario)
import { CatalogDelegatesService } from '../../../services/catalog.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
import { ProductDelegates } from 'src/app/applications/storefront/services/catalog/product.delegates';
// </custom:imports>
/**
 * Base Delegates service for the BrowseCatalog scenario
 */
@Injectable()
export class BrowseCatalogDelegatesService extends CatalogDelegatesService {
  // <custom:properties>
  /** Catalog microservice client: the products of the Scopri page. */
  public product = inject(ProductDelegates);
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/browse-catalog', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
