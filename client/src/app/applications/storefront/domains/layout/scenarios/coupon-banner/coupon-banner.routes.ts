/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: b3aacce7-2f5b-c49d-213c-ba1f9a77823f (scenario)
import { CouponBannerDelegatesService } from './services/coupon-banner.delegates';
import { couponBannerGuard } from './guards/coupon-banner.guard';
import { CouponBannerIndexComponent } from './coupon-banner.index';
import { CouponBannerLandingComponent } from './coupon-banner.landing';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const COUPON_BANNER_ROUTES: Routes = [
  {
    path: '',
    component: CouponBannerIndexComponent,
    canMatch: [
      couponBannerGuard,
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
      caep: { application: 'storefront', domain: 'layout', scenario: 'coupon-banner', c4Id: 'b3aacce7-2f5b-c49d-213c-ba1f9a77823f' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      CouponBannerDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: CouponBannerDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      // </custom:routes>
      { path: '', component: CouponBannerLandingComponent },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront',
      domain: 'layout',
      scenario: 'coupon-banner'
    })
  }
];
