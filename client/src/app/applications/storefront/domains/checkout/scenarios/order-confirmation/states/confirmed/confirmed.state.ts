/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 06cb9e78-adf8-c8d0-aedd-082986669682 (state)
// --inject:imports--
import { IOrderConfirmationPayload } from '../../models/payload.interface';
import { OrderConfirmationDelegatesService } from '../../services/order-confirmation.delegates';
import { ConfirmedActivity } from './confirmed.activity';
// --inject:imports--
import { Component, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
/**
 * State route params interface
 */
export interface IConfirmedRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IConfirmedQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-checkout-order-confirmation-confirmed',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
  ],
  templateUrl: './confirmed.state.html',
  styleUrl: './confirmed.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: ConfirmedActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: ConfirmedActivity,
    },
    // --inject:stateProviders--
  ]
})
export class ConfirmedComponent extends StateComponent<IOrderConfirmationPayload, IConfirmedRouteParams, IConfirmedQueryParams, OrderConfirmationDelegatesService, ConfirmedActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  protected override async onInit(routeParams?: IConfirmedRouteParams, queryParams?: IConfirmedQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IConfirmedRouteParams, IConfirmedQueryParams>) {
    super.onParamsChange(change);
  }
}
