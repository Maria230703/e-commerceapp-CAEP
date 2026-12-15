/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 94e7856b-2956-fc0f-11cb-1ab473d13f54 (state)
// --inject:imports--
import { IFrameConfiguratorPayload } from '../../models/payload.interface';
import { FrameConfiguratorDelegatesService } from '../../services/frame-configurator.delegates';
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
  selector: 'storefront-catalog-frame-configurator-start',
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
export class StartComponent extends StartStateComponent<IFrameConfiguratorPayload, IStartRouteParams, IStartQueryParams, FrameConfiguratorDelegatesService, StartActivity> {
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
