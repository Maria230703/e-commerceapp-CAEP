/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: dda68ea8-1b8d-bab5-b1da-3abc1ba97889 (scenario)
import { OrderConfirmationDelegatesService } from './services/order-confirmation.delegates';
import { orderConfirmationGuard } from './guards/order-confirmation.guard';
import { OrderConfirmationIndexComponent } from './order-confirmation.index';
import { OrderConfirmationLandingComponent } from './order-confirmation.landing';
import { ConfirmedComponent } from './states/confirmed/confirmed.state';
import { StartComponent } from './states/start/start.state';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const ORDER_CONFIRMATION_ROUTES: Routes = [
  {
    path: '',
    component: OrderConfirmationIndexComponent,
    canMatch: [
      orderConfirmationGuard,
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
      caep: { application: 'storefront', domain: 'checkout', scenario: 'order-confirmation', c4Id: 'dda68ea8-1b8d-bab5-b1da-3abc1ba97889' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      OrderConfirmationDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: OrderConfirmationDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      { path: '', redirectTo: 'start', pathMatch: 'full' },
      // </custom:routes>
      { path: '', component: OrderConfirmationLandingComponent },
      {
        path: 'confirmed',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'checkout', scenario: 'order-confirmation', state: 'confirmed', c4Id: '06cb9e78-adf8-c8d0-aedd-082986669682' },
          // <custom:ConfirmedRouteData>
          // </custom:ConfirmedRouteData>
        },
        canMatch: [
          // <custom:ConfirmedCanMatchGuards>
          // </custom:ConfirmedCanMatchGuards>
        ],
        canActivate: [
          // <custom:ConfirmedCanActivateGuards>
          // </custom:ConfirmedCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:ConfirmedCanActivateChildGuards>
          // </custom:ConfirmedCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:ConfirmedCanDeactivateGuards>
          // </custom:ConfirmedCanDeactivateGuards>
        ],
        // <custom:ConfirmedRouteMetadata>
        // </custom:ConfirmedRouteMetadata>
        component: ConfirmedComponent,
      },
      {
        path: 'start',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'checkout', scenario: 'order-confirmation', state: 'start', c4Id: 'd1f84909-08de-5981-d88d-91a63528f3a5' },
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
      domain: 'checkout',
      scenario: 'order-confirmation'
    })
  }
];
