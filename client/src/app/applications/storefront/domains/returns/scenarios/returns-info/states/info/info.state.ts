/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 4f53fc70-f9b0-df46-dc81-7a2c676079e2 (state)
// --inject:imports--
import { IReturnsInfoPayload } from '../../models/payload.interface';
import { ReturnsInfoDelegatesService } from '../../services/returns-info.delegates';
import { InfoActivity } from './info.activity';
// --inject:imports--
import { Component, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
import { StoreNavigationService } from 'src/app/applications/storefront/services/store-navigation.service';
/**
 * State route params interface
 */
export interface IInfoRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IInfoQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-returns-returns-info-info',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
  ],
  templateUrl: './info.state.html',
  styleUrl: './info.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: InfoActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: InfoActivity,
    },
    // --inject:stateProviders--
  ]
})
export class InfoComponent extends StateComponent<IReturnsInfoPayload, IInfoRouteParams, IInfoQueryParams, ReturnsInfoDelegatesService, InfoActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  private readonly storeNavigation = inject(StoreNavigationService);

  /** §REQ:RTRN-INFO-9Z5N9X Back to the catalogue. */
  protected onBack(): void {
    void this.storeNavigation.toCatalog();
  }

  /** §REQ:RTRN-INFO-8V5PAB Opens step 1 of the return request. */
  protected onRequestReturn(): void {
    void this.storeNavigation.toReturnRequest();
  }

  protected override async onInit(routeParams?: IInfoRouteParams, queryParams?: IInfoQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IInfoRouteParams, IInfoQueryParams>) {
    super.onParamsChange(change);
  }
}
