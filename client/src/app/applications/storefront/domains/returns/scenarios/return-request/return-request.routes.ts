/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: 13cba259-fb5d-4e8c-472e-cbf3bc4936db (scenario)
import { ReturnRequestDelegatesService } from './services/return-request.delegates';
import { returnRequestGuard } from './guards/return-request.guard';
import { ReturnRequestIndexComponent } from './return-request.index';
import { ReturnRequestLandingComponent } from './return-request.landing';
import { ItemsComponent } from './states/items/items.state';
import { LookupComponent } from './states/lookup/lookup.state';
import { StartComponent } from './states/start/start.state';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const RETURN_REQUEST_ROUTES: Routes = [
  {
    path: '',
    component: ReturnRequestIndexComponent,
    canMatch: [
      returnRequestGuard,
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
      caep: { application: 'storefront', domain: 'returns', scenario: 'return-request', c4Id: '13cba259-fb5d-4e8c-472e-cbf3bc4936db' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      ReturnRequestDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: ReturnRequestDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      { path: '', redirectTo: 'start', pathMatch: 'full' },
      // </custom:routes>
      { path: '', component: ReturnRequestLandingComponent },
      {
        path: 'items',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'returns', scenario: 'return-request', state: 'items', c4Id: '73548d12-849e-6300-aabb-fc1ba6a7d57d' },
          // <custom:ItemsRouteData>
          // </custom:ItemsRouteData>
        },
        canMatch: [
          // <custom:ItemsCanMatchGuards>
          // </custom:ItemsCanMatchGuards>
        ],
        canActivate: [
          // <custom:ItemsCanActivateGuards>
          // </custom:ItemsCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:ItemsCanActivateChildGuards>
          // </custom:ItemsCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:ItemsCanDeactivateGuards>
          // </custom:ItemsCanDeactivateGuards>
        ],
        // <custom:ItemsRouteMetadata>
        // </custom:ItemsRouteMetadata>
        component: ItemsComponent,
      },
      {
        path: 'lookup',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'returns', scenario: 'return-request', state: 'lookup', c4Id: '445faae4-ad7e-a1e9-6a88-6ed4024f6dff' },
          // <custom:LookupRouteData>
          // </custom:LookupRouteData>
        },
        canMatch: [
          // <custom:LookupCanMatchGuards>
          // </custom:LookupCanMatchGuards>
        ],
        canActivate: [
          // <custom:LookupCanActivateGuards>
          // </custom:LookupCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:LookupCanActivateChildGuards>
          // </custom:LookupCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:LookupCanDeactivateGuards>
          // </custom:LookupCanDeactivateGuards>
        ],
        // <custom:LookupRouteMetadata>
        // </custom:LookupRouteMetadata>
        component: LookupComponent,
      },
      {
        path: 'start',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'returns', scenario: 'return-request', state: 'start', c4Id: '9c6c569a-4fe3-09aa-fc16-d6320f3ac450' },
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
      domain: 'returns',
      scenario: 'return-request'
    })
  }
];
