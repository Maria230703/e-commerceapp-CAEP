/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/routes.ejs */
// @c4-id: 5b4fd28e-bd71-0b5a-c16e-81b3eca978ee (application)
import { StorefrontDelegatesService } from './services/storefront.delegates';
import { storefrontGuard } from './guards/storefront.guard';
import { StorefrontIndexComponent } from './storefront.index';
import { StorefrontLandingComponent } from './storefront.landing';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const STOREFRONT_ROUTES: Routes = [
  {
    path: '',
    component: StorefrontIndexComponent,
    canMatch: [
      storefrontGuard,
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
      caep: { application: 'storefront', c4Id: '5b4fd28e-bd71-0b5a-c16e-81b3eca978ee' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      StorefrontDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: StorefrontDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      /** §REQ:LYT-HDR-AND-LYT-55U9UT The home page of the shop is the Scopri page, not the CAEP welcome landing. */
      { path: '', pathMatch: 'full', redirectTo: 'catalog/browse-catalog/catalog' },
      // </custom:routes>
      { path: '', component: StorefrontLandingComponent },
      {
        path: 'cart',
        // <custom:CartRouteMetadata>
        // </custom:CartRouteMetadata>
        loadChildren: () =>
          import('./domains/cart/cart.routes')
            .then(m => m.CART_ROUTES)
      },
      {
        path: 'catalog',
        // <custom:CatalogRouteMetadata>
        // </custom:CatalogRouteMetadata>
        loadChildren: () =>
          import('./domains/catalog/catalog.routes')
            .then(m => m.CATALOG_ROUTES)
      },
      {
        path: 'checkout',
        // <custom:CheckoutRouteMetadata>
        // </custom:CheckoutRouteMetadata>
        loadChildren: () =>
          import('./domains/checkout/checkout.routes')
            .then(m => m.CHECKOUT_ROUTES)
      },
      {
        path: 'favourites',
        // <custom:FavouritesRouteMetadata>
        // </custom:FavouritesRouteMetadata>
        loadChildren: () =>
          import('./domains/favourites/favourites.routes')
            .then(m => m.FAVOURITES_ROUTES)
      },
      {
        path: 'layout',
        // <custom:LayoutRouteMetadata>
        // </custom:LayoutRouteMetadata>
        loadChildren: () =>
          import('./domains/layout/layout.routes')
            .then(m => m.LAYOUT_ROUTES)
      },
      {
        path: 'returns',
        // <custom:ReturnsRouteMetadata>
        // </custom:ReturnsRouteMetadata>
        loadChildren: () =>
          import('./domains/returns/returns.routes')
            .then(m => m.RETURNS_ROUTES)
      },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront'
    })
  }
];
