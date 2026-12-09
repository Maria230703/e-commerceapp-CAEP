/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 9145cfb6-b851-7c1a-28ec-da3e0ebec510 (state)
// --inject:imports--
import { IPaymentDetailsPayload } from '../../models/payload.interface';
import { PaymentDetailsDelegatesService } from '../../services/payment-details.delegates';
import { DetailsActivity } from './details.activity';
// --inject:imports--
import { Component, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
/**
 * State route params interface
 */
export interface IDetailsRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IDetailsQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-checkout-payment-details-details',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
  ],
  templateUrl: './details.state.html',
  styleUrl: './details.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: DetailsActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: DetailsActivity,
    },
    // --inject:stateProviders--
  ]
})
export class DetailsComponent extends StateComponent<IPaymentDetailsPayload, IDetailsRouteParams, IDetailsQueryParams, PaymentDetailsDelegatesService, DetailsActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  protected override async onInit(routeParams?: IDetailsRouteParams, queryParams?: IDetailsQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IDetailsRouteParams, IDetailsQueryParams>) {
    super.onParamsChange(change);
  }
}
