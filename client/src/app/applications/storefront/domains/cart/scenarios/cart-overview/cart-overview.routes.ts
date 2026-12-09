/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: ddeb8a31-22d7-3618-42e6-7fd6170ad86b (scenario)
import { CartOverviewDelegatesService } from './services/cart-overview.delegates';
import { cartOverviewGuard } from './guards/cart-overview.guard';
import { CartOverviewIndexComponent } from './cart-overview.index';
import { CartOverviewLandingComponent } from './cart-overview.landing';
import { CartComponent } from './states/cart/cart.state';
import { StartComponent } from './states/start/start.state';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const CART_OVERVIEW_ROUTES: Routes = [
  {
    path: '',
    component: CartOverviewIndexComponent,
    canMatch: [
      cartOverviewGuard,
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
      caep: { application: 'storefront', domain: 'cart', scenario: 'cart-overview', c4Id: 'ddeb8a31-22d7-3618-42e6-7fd6170ad86b' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      CartOverviewDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: CartOverviewDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      { path: '', redirectTo: 'start', pathMatch: 'full' },
      // </custom:routes>
      { path: '', component: CartOverviewLandingComponent },
      {
        path: 'cart',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'cart', scenario: 'cart-overview', state: 'cart', c4Id: 'd4bcb709-c01c-8e5a-c618-d0532753b702' },
          // <custom:CartRouteData>
          // </custom:CartRouteData>
        },
        canMatch: [
          // <custom:CartCanMatchGuards>
          // </custom:CartCanMatchGuards>
        ],
        canActivate: [
          // <custom:CartCanActivateGuards>
          // </custom:CartCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:CartCanActivateChildGuards>
          // </custom:CartCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:CartCanDeactivateGuards>
          // </custom:CartCanDeactivateGuards>
        ],
        // <custom:CartRouteMetadata>
        // </custom:CartRouteMetadata>
        component: CartComponent,
      },
      {
        path: 'start',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'cart', scenario: 'cart-overview', state: 'start', c4Id: 'c2643ea9-e9e4-bdce-4b60-15a934d1dd97' },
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
      domain: 'cart',
      scenario: 'cart-overview'
    })
  }
];
