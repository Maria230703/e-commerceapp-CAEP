/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/delegates.ejs */
// @c4-id: d94119ed-6b18-cd9c-8978-37ae43f12a59 (domain)
import { StorefrontDelegatesService } from '../../../services/storefront.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the Favourites domain
 */
@Injectable()
export class FavouritesDelegatesService extends StorefrontDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/favourites', 'domain');
  }
  // <custom:methods>
  // </custom:methods>
}
