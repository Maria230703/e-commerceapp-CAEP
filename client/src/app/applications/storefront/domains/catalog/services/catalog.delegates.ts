/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/delegates.ejs */
// @c4-id: 831f7d5d-9f04-c42e-5f0a-237621ae3741 (domain)
import { StorefrontDelegatesService } from '../../../services/storefront.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the Catalog domain
 */
@Injectable()
export class CatalogDelegatesService extends StorefrontDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/catalog', 'domain');
  }
  // <custom:methods>
  // </custom:methods>
}
