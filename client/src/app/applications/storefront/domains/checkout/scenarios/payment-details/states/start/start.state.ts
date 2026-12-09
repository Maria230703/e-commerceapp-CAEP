/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 319d2033-dcf5-49f3-5b8c-ee3042b50204 (state)
// --inject:imports--
import { IPaymentDetailsPayload } from '../../models/payload.interface';
import { PaymentDetailsDelegatesService } from '../../services/payment-details.delegates';
import { StartActivity } from './start.activity';
// --inject:imports--
import { Component, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StartStateComponent, IParamsChange } from '@caep/ng-core';
/**
 * State route params interface
 */
export interface IStartRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IStartQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-checkout-payment-details-start',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
  ],
  templateUrl: './start.state.html',
  styleUrl: './start.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: StartActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: StartActivity,
    },
    // --inject:stateProviders--
  ]
})
export class StartComponent extends StartStateComponent<IPaymentDetailsPayload, IStartRouteParams, IStartQueryParams, PaymentDetailsDelegatesService, StartActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  protected override async onInit(routeParams?: IStartRouteParams, queryParams?: IStartQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IStartRouteParams, IStartQueryParams>) {
    super.onParamsChange(change);
  }
}
