/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: f64c4fdd-c25b-3ada-007d-14910b43a279 (scenario)
import { FavouritesDelegatesService } from '../../../services/favourites.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
import { ProductDelegates } from 'src/app/applications/storefront/services/catalog/product.delegates';
// </custom:imports>
/**
 * Base Delegates service for the FavouritesOverview scenario
 */
@Injectable()
export class FavouritesOverviewDelegatesService extends FavouritesDelegatesService {
  // <custom:properties>
  /** Catalog service client: the products behind the favourites. */
  public product = inject(ProductDelegates);
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/favourites-overview', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
