/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/routes.ejs */
// @c4-id: 9d3405d9-6091-b14e-dc36-d3c2f62c5199 (domain)
import { ReturnsDelegatesService } from './services/returns.delegates';
import { returnsGuard } from './guards/returns.guard';
import { ReturnsIndexComponent } from './returns.index';
import { ReturnsLandingComponent } from './returns.landing';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const RETURNS_ROUTES: Routes = [
  {
    path: '',
    component: ReturnsIndexComponent,
    canMatch: [
      returnsGuard,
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
      caep: { application: 'storefront', domain: 'returns', c4Id: '9d3405d9-6091-b14e-dc36-d3c2f62c5199' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      ReturnsDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: ReturnsDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      // </custom:routes>
      { path: '', component: ReturnsLandingComponent },
      {
        path: 'return-request',
        // <custom:ReturnRequestRouteMetadata>
        // </custom:ReturnRequestRouteMetadata>
        loadChildren: () =>
          import('./scenarios/return-request/return-request.routes')
            .then(m => m.RETURN_REQUEST_ROUTES)
      },
      {
        path: 'returns-info',
        // <custom:ReturnsInfoRouteMetadata>
        // </custom:ReturnsInfoRouteMetadata>
        loadChildren: () =>
          import('./scenarios/returns-info/returns-info.routes')
            .then(m => m.RETURNS_INFO_ROUTES)
      },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront',
      domain: 'returns'
    })
  }
];
