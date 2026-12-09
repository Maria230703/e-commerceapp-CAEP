/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/delegates.ejs */
// @c4-id: 5b4fd28e-bd71-0b5a-c16e-81b3eca978ee (application)
import { CatalogDelegates } from './catalog/catalog.delegates';
import { OrdersDelegates } from './orders/orders.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
import { BaseLayeredProxyDelegates } from '@caep/ng-core';
// </custom:imports>
/**
 * Base Delegates service for the Storefront application
 */
@Injectable()
export class StorefrontDelegatesService extends BaseLayeredProxyDelegates {
  /**
   * Serves the six catalogue products with details, images and categories.
   */
  public catalog = inject(CatalogDelegates);
  /**
   * Applies shipping and coupon rules, simulates payment, persists orders (and later returns).
   */
  public orders = inject(OrdersDelegates);
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/storefront', 'application');
  }
  // <custom:methods>
  // </custom:methods>
}
