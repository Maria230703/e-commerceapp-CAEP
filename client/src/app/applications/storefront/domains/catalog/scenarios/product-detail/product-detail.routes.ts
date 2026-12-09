/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: 7fc46fb7-9952-0257-efac-d28eb6ee69c4 (scenario)
import { ProductDetailDelegatesService } from './services/product-detail.delegates';
import { productDetailGuard } from './guards/product-detail.guard';
import { ProductDetailIndexComponent } from './product-detail.index';
import { ProductDetailLandingComponent } from './product-detail.landing';
import { ProductComponent } from './states/product/product.state';
import { StartComponent } from './states/start/start.state';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const PRODUCT_DETAIL_ROUTES: Routes = [
  {
    path: '',
    component: ProductDetailIndexComponent,
    canMatch: [
      productDetailGuard,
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
      caep: { application: 'storefront', domain: 'catalog', scenario: 'product-detail', c4Id: '7fc46fb7-9952-0257-efac-d28eb6ee69c4' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      ProductDetailDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: ProductDetailDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      { path: '', redirectTo: 'start', pathMatch: 'full' },
      // </custom:routes>
      { path: '', component: ProductDetailLandingComponent },
      {
        path: 'product/:slug',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'catalog', scenario: 'product-detail', state: 'product', c4Id: '6a7e2a8e-1588-056c-8ca7-4a2943913f8c' },
          // <custom:ProductRouteData>
          // </custom:ProductRouteData>
        },
        canMatch: [
          // <custom:ProductCanMatchGuards>
          // </custom:ProductCanMatchGuards>
        ],
        canActivate: [
          // <custom:ProductCanActivateGuards>
          // </custom:ProductCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:ProductCanActivateChildGuards>
          // </custom:ProductCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:ProductCanDeactivateGuards>
          // </custom:ProductCanDeactivateGuards>
        ],
        // <custom:ProductRouteMetadata>
        // </custom:ProductRouteMetadata>
        component: ProductComponent,
      },
      {
        path: 'start',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'catalog', scenario: 'product-detail', state: 'start', c4Id: '275fdbe5-0532-d91b-197e-c7cfce7898a1' },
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
      scenario: 'product-detail'
    })
  }
];
