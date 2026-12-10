/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/routes.ejs */
// @c4-id: 9cbb6e9f-309b-cdc3-20b7-ebbcba81d58e (domain)
import { LayoutDelegatesService } from './services/layout.delegates';
import { layoutGuard } from './guards/layout.guard';
import { LayoutIndexComponent } from './layout.index';
import { LayoutLandingComponent } from './layout.landing';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const LAYOUT_ROUTES: Routes = [
  {
    path: '',
    component: LayoutIndexComponent,
    canMatch: [
      layoutGuard,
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
      caep: { application: 'storefront', domain: 'layout', c4Id: '9cbb6e9f-309b-cdc3-20b7-ebbcba81d58e' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      LayoutDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: LayoutDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      // </custom:routes>
      { path: '', component: LayoutLandingComponent },
      {
        path: 'coupon-banner',
        // <custom:CouponBannerRouteMetadata>
        // </custom:CouponBannerRouteMetadata>
        loadChildren: () =>
          import('./scenarios/coupon-banner/coupon-banner.routes')
            .then(m => m.COUPON_BANNER_ROUTES)
      },
      {
        path: 'header',
        // <custom:HeaderRouteMetadata>
        // </custom:HeaderRouteMetadata>
        loadChildren: () =>
          import('./scenarios/header/header.routes')
            .then(m => m.HEADER_ROUTES)
      },
      {
        path: 'language-switcher',
        // <custom:LanguageSwitcherRouteMetadata>
        // </custom:LanguageSwitcherRouteMetadata>
        loadChildren: () =>
          import('./scenarios/language-switcher/language-switcher.routes')
            .then(m => m.LANGUAGE_SWITCHER_ROUTES)
      },
      {
        path: 'theme-toggle',
        // <custom:ThemeToggleRouteMetadata>
        // </custom:ThemeToggleRouteMetadata>
        loadChildren: () =>
          import('./scenarios/theme-toggle/theme-toggle.routes')
            .then(m => m.THEME_TOGGLE_ROUTES)
      },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront',
      domain: 'layout'
    })
  }
];
