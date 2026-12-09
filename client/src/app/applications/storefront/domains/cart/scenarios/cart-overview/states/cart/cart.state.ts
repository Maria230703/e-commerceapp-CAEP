/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: d4bcb709-c01c-8e5a-c618-d0532753b702 (state)
// --inject:imports--
import { ICartOverviewPayload } from '../../models/payload.interface';
import { CartOverviewDelegatesService } from '../../services/cart-overview.delegates';
import { CartActivity } from './cart.activity';
// --inject:imports--
import { Component, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
/**
 * State route params interface
 */
export interface ICartRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface ICartQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-cart-cart-overview-cart',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
  ],
  templateUrl: './cart.state.html',
  styleUrl: './cart.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: CartActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: CartActivity,
    },
    // --inject:stateProviders--
  ]
})
export class CartComponent extends StateComponent<ICartOverviewPayload, ICartRouteParams, ICartQueryParams, CartOverviewDelegatesService, CartActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  protected override async onInit(routeParams?: ICartRouteParams, queryParams?: ICartQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<ICartRouteParams, ICartQueryParams>) {
    super.onParamsChange(change);
  }
}
