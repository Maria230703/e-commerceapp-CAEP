/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: f64c4fdd-c25b-3ada-007d-14910b43a279 (scenario)
import { FavouritesOverviewDelegatesService } from './services/favourites-overview.delegates';
import { favouritesOverviewGuard } from './guards/favourites-overview.guard';
import { FavouritesOverviewIndexComponent } from './favourites-overview.index';
import { FavouritesOverviewLandingComponent } from './favourites-overview.landing';
import { FavouritesComponent } from './states/favourites/favourites.state';
import { StartComponent } from './states/start/start.state';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const FAVOURITES_OVERVIEW_ROUTES: Routes = [
  {
    path: '',
    component: FavouritesOverviewIndexComponent,
    canMatch: [
      favouritesOverviewGuard,
      // <custom:routeGuards>
      // </custom:routeGuards>
    ],
    canActivate: [
      // <custom:canActivateGuards>
      // </custom:canActivateGuards>
    ],
    canActivateChild: [
      // <custom:canActivateChildGuards>
      // </custom:canActivateChildGuards>
    ],
    canDeactivate: [
      // <custom:canDeactivateGuards>
      // </custom:canDeactivateGuards>
    ],
    data: {
      // CAEP page coordinates: read by the dev-mode inspector overlay to open the
      // exact generated artifacts (source/template/C4/requirements) of the page.
      caep: { application: 'storefront', domain: 'favourites', scenario: 'favourites-overview', c4Id: 'f64c4fdd-c25b-3ada-007d-14910b43a279' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      FavouritesOverviewDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: FavouritesOverviewDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      { path: '', redirectTo: 'start', pathMatch: 'full' },
      // </custom:routes>
      { path: '', component: FavouritesOverviewLandingComponent },
      {
        path: 'favourites',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'favourites', scenario: 'favourites-overview', state: 'favourites', c4Id: '61f982d3-fe6b-169e-a29e-11deb55bdf0e' },
          // <custom:FavouritesRouteData>
          // </custom:FavouritesRouteData>
        },
        canMatch: [
          // <custom:FavouritesCanMatchGuards>
          // </custom:FavouritesCanMatchGuards>
        ],
        canActivate: [
          // <custom:FavouritesCanActivateGuards>
          // </custom:FavouritesCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:FavouritesCanActivateChildGuards>
          // </custom:FavouritesCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:FavouritesCanDeactivateGuards>
          // </custom:FavouritesCanDeactivateGuards>
        ],
        // <custom:FavouritesRouteMetadata>
        // </custom:FavouritesRouteMetadata>
        component: FavouritesComponent,
      },
      {
        path: 'start',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'favourites', scenario: 'favourites-overview', state: 'start', c4Id: '61cc3bbe-6021-c281-9710-0a1cb0776f13' },
          // <custom:StartRouteData>
          // </custom:StartRouteData>
        },
        canMatch: [
          // <custom:StartCanMatchGuards>
          // </custom:StartCanMatchGuards>
        ],
        canActivate: [
          // <custom:StartCanActivateGuards>
          // </custom:StartCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:StartCanActivateChildGuards>
          // </custom:StartCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:StartCanDeactivateGuards>
          // </custom:StartCanDeactivateGuards>
        ],
        // <custom:StartRouteMetadata>
        // </custom:StartRouteMetadata>
        component: StartComponent,
      },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront',
      domain: 'favourites',
      scenario: 'favourites-overview'
    })
  }
];
