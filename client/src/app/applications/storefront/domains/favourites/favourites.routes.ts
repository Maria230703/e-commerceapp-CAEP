/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/routes.ejs */
// @c4-id: d94119ed-6b18-cd9c-8978-37ae43f12a59 (domain)
import { FavouritesDelegatesService } from './services/favourites.delegates';
import { favouritesGuard } from './guards/favourites.guard';
import { FavouritesIndexComponent } from './favourites.index';
import { FavouritesLandingComponent } from './favourites.landing';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const FAVOURITES_ROUTES: Routes = [
  {
    path: '',
    component: FavouritesIndexComponent,
    canMatch: [
      favouritesGuard,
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
      caep: { application: 'storefront', domain: 'favourites', c4Id: 'd94119ed-6b18-cd9c-8978-37ae43f12a59' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      FavouritesDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: FavouritesDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      // </custom:routes>
      { path: '', component: FavouritesLandingComponent },
      {
        path: 'favourites-overview',
        // <custom:FavouritesOverviewRouteMetadata>
        // </custom:FavouritesOverviewRouteMetadata>
        loadChildren: () =>
          import('./scenarios/favourites-overview/favourites-overview.routes')
            .then(m => m.FAVOURITES_OVERVIEW_ROUTES)
      },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront',
      domain: 'favourites'
    })
  }
];
