/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 6a7e2a8e-1588-056c-8ca7-4a2943913f8c (state)
// --inject:imports--
import { IProductDetailPayload } from '../../models/payload.interface';
import { ProductDetailDelegatesService } from '../../services/product-detail.delegates';
import { ProductActivity } from './product.activity';
// --inject:imports--
import { Component, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
/**
 * State route params interface
 */
export interface IProductRouteParams {
  // --inject:routeParams--
  /**
   * Slug of the product shown, e.g. lampada-lume
   */
  slug: string;
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IProductQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-catalog-product-detail-product',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
  ],
  templateUrl: './product.state.html',
  styleUrl: './product.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: ProductActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: ProductActivity,
    },
    // --inject:stateProviders--
  ]
})
export class ProductComponent extends StateComponent<IProductDetailPayload, IProductRouteParams, IProductQueryParams, ProductDetailDelegatesService, ProductActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  protected override async onInit(routeParams?: IProductRouteParams, queryParams?: IProductQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IProductRouteParams, IProductQueryParams>) {
    super.onParamsChange(change);
  }
}
