/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: 17d5ff0e-0d76-63c8-7def-98b48df95bd4 (scenario)
import { HeaderDelegatesService } from './services/header.delegates';
import { headerGuard } from './guards/header.guard';
import { HeaderIndexComponent } from './header.index';
import { HeaderLandingComponent } from './header.landing';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const HEADER_ROUTES: Routes = [
  {
    path: '',
    component: HeaderIndexComponent,
    canMatch: [
      headerGuard,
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
      caep: { application: 'storefront', domain: 'layout', scenario: 'header', c4Id: '17d5ff0e-0d76-63c8-7def-98b48df95bd4' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      HeaderDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: HeaderDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      // </custom:routes>
      { path: '', component: HeaderLandingComponent },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront',
      domain: 'layout',
      scenario: 'header'
    })
  }
];
