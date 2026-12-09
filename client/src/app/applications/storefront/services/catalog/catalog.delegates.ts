/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/services/delegate.ejs */
// @c4-id: 6af2cf2c-6228-5ced-8998-9798c096a967 (controller)
import { environment } from 'src/environments/environment';
import { ProductDelegates } from '././product.delegates';
// <custom:imports>
import { HttpContext } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BaseProxyDelegates, NO_DATA_CONTEXT_ATTACH } from '@caep/ng-core';
import { lastValueFrom } from 'rxjs';
// </custom:imports>
@Injectable({ providedIn: 'any' })
export class CatalogDelegates extends BaseProxyDelegates {
  // <custom:fields>
  // </custom:fields>
  /**
   * The HTTP API that reads Product.
   */
  public product: ProductDelegates = inject(ProductDelegates);
  public constructor() {
    super();
    this.setBaseUrl(`${environment.api}/api/eshop/store/catalog`);
    // <custom:constructor>
    // </custom:constructor>
  }
  // <custom:methods>
  // </custom:methods>
}
