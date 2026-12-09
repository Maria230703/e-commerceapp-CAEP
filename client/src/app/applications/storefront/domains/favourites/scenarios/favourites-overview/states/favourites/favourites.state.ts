/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 61f982d3-fe6b-169e-a29e-11deb55bdf0e (state)
// --inject:imports--
import { IFavouritesOverviewPayload } from '../../models/payload.interface';
import { FavouritesOverviewDelegatesService } from '../../services/favourites-overview.delegates';
import { FavouritesActivity } from './favourites.activity';
// --inject:imports--
import { Component, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
/**
 * State route params interface
 */
export interface IFavouritesRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IFavouritesQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-favourites-favourites-overview-favourites',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
  ],
  templateUrl: './favourites.state.html',
  styleUrl: './favourites.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: FavouritesActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: FavouritesActivity,
    },
    // --inject:stateProviders--
  ]
})
export class FavouritesComponent extends StateComponent<IFavouritesOverviewPayload, IFavouritesRouteParams, IFavouritesQueryParams, FavouritesOverviewDelegatesService, FavouritesActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  protected override async onInit(routeParams?: IFavouritesRouteParams, queryParams?: IFavouritesQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IFavouritesRouteParams, IFavouritesQueryParams>) {
    super.onParamsChange(change);
  }
}
