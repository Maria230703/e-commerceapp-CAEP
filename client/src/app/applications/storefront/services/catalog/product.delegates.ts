/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/services/delegate.ejs */
// @c4-id: ce081eeb-a5cf-0872-1a9a-1a58f4ada5c9 (controller)
import { ensureReflectionTypes } from '@caep/ng-reflection';
import { environment } from 'src/environments/environment';
import { IGetProductByIdResponse } from './../../models/catalog/get-product-by-id.envelope';
import { IGetProductBySlugResponse } from './../../models/catalog/get-product-by-slug.envelope';
import { IGetProductsResponse } from './../../models/catalog/get-products.envelope';
import { Product } from './../../models/catalog/product.dto';
import { ProductCategory } from './../../models/catalog/product-category.enum';
// <custom:imports>
import { HttpContext } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BaseProxyDelegates, NO_DATA_CONTEXT_ATTACH } from '@caep/ng-core';
import { lastValueFrom } from 'rxjs';
// </custom:imports>
@Injectable({ providedIn: 'any' })
export class ProductDelegates extends BaseProxyDelegates {
  // <custom:fields>
  // </custom:fields>
  public constructor() {
    super();
    this.setBaseUrl(`${environment.api}/api/eshop/store/catalog/product`);
    ensureReflectionTypes([Product,
      ProductCategory]);
    // <custom:constructor>
    // </custom:constructor>
  }
  /**
   * Reads a Product by its id.
   */
  public getProductById(id: string) {
    return this.http.get<IGetProductByIdResponse>(
      `${this.getBaseUrl()}/getProductById`,
      { params: this.buildQueryParams({ id }) }
    );
  }
  /**
   * Reads a Product by its id. async
   */
  public getProductByIdAsync(id: string) {
    return lastValueFrom(this.getProductById(id));
  }
  /**
   * Reads a Product by its stable slug.
   */
  public getProductBySlug(slug: string) {
    return this.http.get<IGetProductBySlugResponse>(
      `${this.getBaseUrl()}/getProductBySlug`,
      { params: this.buildQueryParams({ slug }) }
    );
  }
  /**
   * Reads a Product by its stable slug. async
   */
  public getProductBySlugAsync(slug: string) {
    return lastValueFrom(this.getProductBySlug(slug));
  }
  /**
   * Reads the Products.
   */
  public getProducts(category?: ProductCategory, search?: string) {
    return this.http.get<IGetProductsResponse>(
      `${this.getBaseUrl()}/getProducts`,
      { params: this.buildQueryParams({ category, search }) }
    );
  }
  /**
   * Reads the Products. async
   */
  public getProductsAsync(category?: ProductCategory, search?: string) {
    return lastValueFrom(this.getProducts(category, search));
  }
  // <custom:methods>
  // </custom:methods>
}
