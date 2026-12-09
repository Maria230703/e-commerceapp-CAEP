/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/routes.ejs */
// @c4-id: eae309a5-28b6-9daf-c534-25d2b91bfa0d (domain)
import { CartDelegatesService } from './services/cart.delegates';
import { cartGuard } from './guards/cart.guard';
import { CartIndexComponent } from './cart.index';
import { CartLandingComponent } from './cart.landing';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const CART_ROUTES: Routes = [
  {
    path: '',
    component: CartIndexComponent,
    canMatch: [
      cartGuard,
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
      caep: { application: 'storefront', domain: 'cart', c4Id: 'eae309a5-28b6-9daf-c534-25d2b91bfa0d' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      CartDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: CartDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      // </custom:routes>
      { path: '', component: CartLandingComponent },
      {
        path: 'cart-overview',
        // <custom:CartOverviewRouteMetadata>
        // </custom:CartOverviewRouteMetadata>
        loadChildren: () =>
          import('./scenarios/cart-overview/cart-overview.routes')
            .then(m => m.CART_OVERVIEW_ROUTES)
      },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront',
      domain: 'cart'
    })
  }
];
