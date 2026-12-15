/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 869e658e-7414-041e-26df-67616d557dec (state)
// --inject:imports--
import { IFrameConfiguratorPayload } from '../../models/payload.interface';
import { FrameConfiguratorDelegatesService } from '../../services/frame-configurator.delegates';
import { ConfiguratorActivity } from './configurator.activity';
// --inject:imports--
import { Component, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
import { StoreNavigationService } from 'src/app/applications/storefront/services/store-navigation.service';
import { FrameConfiguratorComponent } from 'src/app/applications/storefront/components/frame-configurator/frame-configurator.component';
/**
 * State route params interface
 */
export interface IConfiguratorRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IConfiguratorQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-catalog-frame-configurator-configurator',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
    FrameConfiguratorComponent,
  ],
  templateUrl: './configurator.state.html',
  styleUrl: './configurator.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: ConfiguratorActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: ConfiguratorActivity,
    },
    // --inject:stateProviders--
  ]
})
export class ConfiguratorComponent extends StateComponent<IFrameConfiguratorPayload, IConfiguratorRouteParams, IConfiguratorQueryParams, FrameConfiguratorDelegatesService, ConfiguratorActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  private readonly storeNavigation = inject(StoreNavigationService);

  /** §REQ:PRSN-CRNC-TMM-010 "← Torna al catalogo" goes back to Scopri. */
  protected onBack(): void {
    void this.storeNavigation.toCatalog();
  }

  protected override async onInit(routeParams?: IConfiguratorRouteParams, queryParams?: IConfiguratorQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IConfiguratorRouteParams, IConfiguratorQueryParams>) {
    super.onParamsChange(change);
  }
}
