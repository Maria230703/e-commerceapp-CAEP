/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 90f61fac-1e1f-aab4-a5ac-0b64014d8311 (state)
// --inject:imports--
import { IBrowseCatalogPayload } from '../../models/payload.interface';
import { BrowseCatalogDelegatesService } from '../../services/browse-catalog.delegates';
import { CatalogActivity } from './catalog.activity';
// --inject:imports--
import { Component, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
/**
 * State route params interface
 */
export interface ICatalogRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface ICatalogQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-catalog-browse-catalog-catalog',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
  ],
  templateUrl: './catalog.state.html',
  styleUrl: './catalog.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: CatalogActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: CatalogActivity,
    },
    // --inject:stateProviders--
  ]
})
export class CatalogComponent extends StateComponent<IBrowseCatalogPayload, ICatalogRouteParams, ICatalogQueryParams, BrowseCatalogDelegatesService, CatalogActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  protected override async onInit(routeParams?: ICatalogRouteParams, queryParams?: ICatalogQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<ICatalogRouteParams, ICatalogQueryParams>) {
    super.onParamsChange(change);
  }
}
