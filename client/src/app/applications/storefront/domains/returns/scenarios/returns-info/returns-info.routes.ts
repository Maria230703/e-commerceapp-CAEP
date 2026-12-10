/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: f26cdd57-7702-27f0-4bbe-84be19eb550b (scenario)
import { ReturnsInfoDelegatesService } from './services/returns-info.delegates';
import { returnsInfoGuard } from './guards/returns-info.guard';
import { ReturnsInfoIndexComponent } from './returns-info.index';
import { ReturnsInfoLandingComponent } from './returns-info.landing';
import { InfoComponent } from './states/info/info.state';
import { StartComponent } from './states/start/start.state';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const RETURNS_INFO_ROUTES: Routes = [
  {
    path: '',
    component: ReturnsInfoIndexComponent,
    canMatch: [
      returnsInfoGuard,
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
      caep: { application: 'storefront', domain: 'returns', scenario: 'returns-info', c4Id: 'f26cdd57-7702-27f0-4bbe-84be19eb550b' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      ReturnsInfoDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: ReturnsInfoDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      { path: '', redirectTo: 'start', pathMatch: 'full' },
      // </custom:routes>
      { path: '', component: ReturnsInfoLandingComponent },
      {
        path: 'info',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'returns', scenario: 'returns-info', state: 'info', c4Id: '4f53fc70-f9b0-df46-dc81-7a2c676079e2' },
          // <custom:InfoRouteData>
          // </custom:InfoRouteData>
        },
        canMatch: [
          // <custom:InfoCanMatchGuards>
          // </custom:InfoCanMatchGuards>
        ],
        canActivate: [
          // <custom:InfoCanActivateGuards>
          // </custom:InfoCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:InfoCanActivateChildGuards>
          // </custom:InfoCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:InfoCanDeactivateGuards>
          // </custom:InfoCanDeactivateGuards>
        ],
        // <custom:InfoRouteMetadata>
        // </custom:InfoRouteMetadata>
        component: InfoComponent,
      },
      {
        path: 'start',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'returns', scenario: 'returns-info', state: 'start', c4Id: '4084abda-4e75-a3d6-876f-4a4fee0b97e3' },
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
      scenario: 'returns-info'
    })
  }
];
