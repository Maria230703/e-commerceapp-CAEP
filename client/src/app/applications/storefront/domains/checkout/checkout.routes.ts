/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/routes.ejs */
// @c4-id: 13d4d975-d0bd-b603-0054-235caf4c61f0 (domain)
import { CheckoutDelegatesService } from './services/checkout.delegates';
import { checkoutGuard } from './guards/checkout.guard';
import { CheckoutIndexComponent } from './checkout.index';
import { CheckoutLandingComponent } from './checkout.landing';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const CHECKOUT_ROUTES: Routes = [
  {
    path: '',
    component: CheckoutIndexComponent,
    canMatch: [
      checkoutGuard,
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
      caep: { application: 'storefront', domain: 'checkout', c4Id: '13d4d975-d0bd-b603-0054-235caf4c61f0' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      CheckoutDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: CheckoutDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      // </custom:routes>
      { path: '', component: CheckoutLandingComponent },
      {
        path: 'order-confirmation',
        // <custom:OrderConfirmationRouteMetadata>
        // </custom:OrderConfirmationRouteMetadata>
        loadChildren: () =>
          import('./scenarios/order-confirmation/order-confirmation.routes')
            .then(m => m.ORDER_CONFIRMATION_ROUTES)
      },
      {
        path: 'payment-details',
        // <custom:PaymentDetailsRouteMetadata>
        // </custom:PaymentDetailsRouteMetadata>
        loadChildren: () =>
          import('./scenarios/payment-details/payment-details.routes')
            .then(m => m.PAYMENT_DETAILS_ROUTES)
      },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront',
      domain: 'checkout'
    })
  }
];
