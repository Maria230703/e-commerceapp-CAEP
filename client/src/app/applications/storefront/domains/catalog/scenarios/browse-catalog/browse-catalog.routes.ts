/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: fc64e2c7-19aa-903e-9861-c5e37709d392 (scenario)
import { BrowseCatalogDelegatesService } from './services/browse-catalog.delegates';
import { browseCatalogGuard } from './guards/browse-catalog.guard';
import { BrowseCatalogIndexComponent } from './browse-catalog.index';
import { BrowseCatalogLandingComponent } from './browse-catalog.landing';
import { CatalogComponent } from './states/catalog/catalog.state';
import { StartComponent } from './states/start/start.state';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const BROWSE_CATALOG_ROUTES: Routes = [
  {
    path: '',
    component: BrowseCatalogIndexComponent,
    canMatch: [
      browseCatalogGuard,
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
      caep: { application: 'storefront', domain: 'catalog', scenario: 'browse-catalog', c4Id: 'fc64e2c7-19aa-903e-9861-c5e37709d392' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      BrowseCatalogDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: BrowseCatalogDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      { path: '', redirectTo: 'start', pathMatch: 'full' },
      // </custom:routes>
      { path: '', component: BrowseCatalogLandingComponent },
      {
        path: 'catalog',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'catalog', scenario: 'browse-catalog', state: 'catalog', c4Id: '90f61fac-1e1f-aab4-a5ac-0b64014d8311' },
          // <custom:CatalogRouteData>
          // </custom:CatalogRouteData>
        },
        canMatch: [
          // <custom:CatalogCanMatchGuards>
          // </custom:CatalogCanMatchGuards>
        ],
        canActivate: [
          // <custom:CatalogCanActivateGuards>
          // </custom:CatalogCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:CatalogCanActivateChildGuards>
          // </custom:CatalogCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:CatalogCanDeactivateGuards>
          // </custom:CatalogCanDeactivateGuards>
        ],
        // <custom:CatalogRouteMetadata>
        // </custom:CatalogRouteMetadata>
        component: CatalogComponent,
      },
      {
        path: 'start',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'catalog', scenario: 'browse-catalog', state: 'start', c4Id: '835042bb-ccc6-7642-a331-f6a0dabe5c88' },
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
      domain: 'catalog',
      scenario: 'browse-catalog'
    })
  }
];
