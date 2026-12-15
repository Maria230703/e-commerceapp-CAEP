/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/routes.ejs */
// @c4-id: 831f7d5d-9f04-c42e-5f0a-237621ae3741 (domain)
import { CatalogDelegatesService } from './services/catalog.delegates';
import { catalogGuard } from './guards/catalog.guard';
import { CatalogIndexComponent } from './catalog.index';
import { CatalogLandingComponent } from './catalog.landing';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const CATALOG_ROUTES: Routes = [
  {
    path: '',
    component: CatalogIndexComponent,
    canMatch: [
      catalogGuard,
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
      caep: { application: 'storefront', domain: 'catalog', c4Id: '831f7d5d-9f04-c42e-5f0a-237621ae3741' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      CatalogDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: CatalogDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      // </custom:routes>
      { path: '', component: CatalogLandingComponent },
      {
        path: 'browse-catalog',
        // <custom:BrowseCatalogRouteMetadata>
        // </custom:BrowseCatalogRouteMetadata>
        loadChildren: () =>
          import('./scenarios/browse-catalog/browse-catalog.routes')
            .then(m => m.BROWSE_CATALOG_ROUTES)
      },
      {
        path: 'frame-configurator',
        // <custom:FrameConfiguratorRouteMetadata>
        // </custom:FrameConfiguratorRouteMetadata>
        loadChildren: () =>
          import('./scenarios/frame-configurator/frame-configurator.routes')
            .then(m => m.FRAME_CONFIGURATOR_ROUTES)
      },
      {
        path: 'product-detail',
        // <custom:ProductDetailRouteMetadata>
        // </custom:ProductDetailRouteMetadata>
        loadChildren: () =>
          import('./scenarios/product-detail/product-detail.routes')
            .then(m => m.PRODUCT_DETAIL_ROUTES)
      },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront',
      domain: 'catalog'
    })
  }
];
