/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 73548d12-849e-6300-aabb-fc1ba6a7d57d (state)
// --inject:imports--
import { IReturnRequestPayload } from '../../models/payload.interface';
import { ReturnRequestDelegatesService } from '../../services/return-request.delegates';
import { ItemsActivity } from './items.activity';
// --inject:imports--
import { Component, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
/**
 * State route params interface
 */
export interface IItemsRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IItemsQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-returns-return-request-items',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
  ],
  templateUrl: './items.state.html',
  styleUrl: './items.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: ItemsActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: ItemsActivity,
    },
    // --inject:stateProviders--
  ]
})
export class ItemsComponent extends StateComponent<IReturnRequestPayload, IItemsRouteParams, IItemsQueryParams, ReturnRequestDelegatesService, ItemsActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  protected override async onInit(routeParams?: IItemsRouteParams, queryParams?: IItemsQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IItemsRouteParams, IItemsQueryParams>) {
    super.onParamsChange(change);
  }
}
