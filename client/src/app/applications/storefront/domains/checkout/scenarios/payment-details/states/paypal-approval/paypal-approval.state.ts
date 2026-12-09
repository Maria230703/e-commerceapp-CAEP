/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 67f06b17-4440-5eb4-246b-e154b0e73584 (state)
// --inject:imports--
import { IPaymentDetailsPayload } from '../../models/payload.interface';
import { PaymentDetailsDelegatesService } from '../../services/payment-details.delegates';
import { PaypalApprovalActivity } from './paypal-approval.activity';
// --inject:imports--
import { Component, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
/**
 * State route params interface
 */
export interface IPaypalApprovalRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IPaypalApprovalQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-checkout-payment-details-paypal-approval',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
  ],
  templateUrl: './paypal-approval.state.html',
  styleUrl: './paypal-approval.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: PaypalApprovalActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: PaypalApprovalActivity,
    },
    // --inject:stateProviders--
  ]
})
export class PaypalApprovalComponent extends StateComponent<IPaymentDetailsPayload, IPaypalApprovalRouteParams, IPaypalApprovalQueryParams, PaymentDetailsDelegatesService, PaypalApprovalActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  protected override async onInit(routeParams?: IPaypalApprovalRouteParams, queryParams?: IPaypalApprovalQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IPaypalApprovalRouteParams, IPaypalApprovalQueryParams>) {
    super.onParamsChange(change);
  }
}
