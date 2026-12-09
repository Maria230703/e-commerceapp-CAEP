/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: 0dc967e9-93e4-1643-8b96-8675b53fdd55 (scenario)
import { PaymentDetailsDelegatesService } from './services/payment-details.delegates';
import { paymentDetailsGuard } from './guards/payment-details.guard';
import { PaymentDetailsIndexComponent } from './payment-details.index';
import { PaymentDetailsLandingComponent } from './payment-details.landing';
import { DetailsComponent } from './states/details/details.state';
import { PaypalApprovalComponent } from './states/paypal-approval/paypal-approval.state';
import { StartComponent } from './states/start/start.state';
import { requireCartItemsGuard } from './guards/require-cart-items.guard';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const PAYMENT_DETAILS_ROUTES: Routes = [
  {
    path: '',
    component: PaymentDetailsIndexComponent,
    canMatch: [
      paymentDetailsGuard,
      // <custom:routeGuards>
      // </custom:routeGuards>
    ],
    canActivate: [
      requireCartItemsGuard,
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
      caep: { application: 'storefront', domain: 'checkout', scenario: 'payment-details', c4Id: '0dc967e9-93e4-1643-8b96-8675b53fdd55' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      PaymentDetailsDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: PaymentDetailsDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      { path: '', redirectTo: 'start', pathMatch: 'full' },
      // </custom:routes>
      { path: '', component: PaymentDetailsLandingComponent },
      {
        path: 'details',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'checkout', scenario: 'payment-details', state: 'details', c4Id: '9145cfb6-b851-7c1a-28ec-da3e0ebec510' },
          // <custom:DetailsRouteData>
          // </custom:DetailsRouteData>
        },
        canMatch: [
          // <custom:DetailsCanMatchGuards>
          // </custom:DetailsCanMatchGuards>
        ],
        canActivate: [
          // <custom:DetailsCanActivateGuards>
          // </custom:DetailsCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:DetailsCanActivateChildGuards>
          // </custom:DetailsCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:DetailsCanDeactivateGuards>
          // </custom:DetailsCanDeactivateGuards>
        ],
        // <custom:DetailsRouteMetadata>
        // </custom:DetailsRouteMetadata>
        component: DetailsComponent,
      },
      {
        path: 'paypal-approval',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'checkout', scenario: 'payment-details', state: 'paypal-approval', c4Id: '67f06b17-4440-5eb4-246b-e154b0e73584' },
          // <custom:PaypalApprovalRouteData>
          // </custom:PaypalApprovalRouteData>
        },
        canMatch: [
          // <custom:PaypalApprovalCanMatchGuards>
          // </custom:PaypalApprovalCanMatchGuards>
        ],
        canActivate: [
          // <custom:PaypalApprovalCanActivateGuards>
          // </custom:PaypalApprovalCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:PaypalApprovalCanActivateChildGuards>
          // </custom:PaypalApprovalCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:PaypalApprovalCanDeactivateGuards>
          // </custom:PaypalApprovalCanDeactivateGuards>
        ],
        // <custom:PaypalApprovalRouteMetadata>
        // </custom:PaypalApprovalRouteMetadata>
        component: PaypalApprovalComponent,
      },
      {
        path: 'start',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'checkout', scenario: 'payment-details', state: 'start', c4Id: '319d2033-dcf5-49f3-5b8c-ee3042b50204' },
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
      scenario: 'payment-details'
    })
  }
];
