/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: a840c168-1a05-4dea-ab14-a2197ee5202f (scenario)
import { FrameConfiguratorDelegatesService } from './services/frame-configurator.delegates';
import { frameConfiguratorGuard } from './guards/frame-configurator.guard';
import { FrameConfiguratorIndexComponent } from './frame-configurator.index';
import { FrameConfiguratorLandingComponent } from './frame-configurator.landing';
import { ConfiguratorComponent } from './states/configurator/configurator.state';
import { StartComponent } from './states/start/start.state';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const FRAME_CONFIGURATOR_ROUTES: Routes = [
  {
    path: '',
    component: FrameConfiguratorIndexComponent,
    canMatch: [
      frameConfiguratorGuard,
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
      caep: { application: 'storefront', domain: 'catalog', scenario: 'frame-configurator', c4Id: 'a840c168-1a05-4dea-ab14-a2197ee5202f' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      FrameConfiguratorDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: FrameConfiguratorDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      { path: '', redirectTo: 'start', pathMatch: 'full' },
      // </custom:routes>
      { path: '', component: FrameConfiguratorLandingComponent },
      {
        path: 'configurator',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'catalog', scenario: 'frame-configurator', state: 'configurator', c4Id: '869e658e-7414-041e-26df-67616d557dec' },
          // <custom:ConfiguratorRouteData>
          // </custom:ConfiguratorRouteData>
        },
        canMatch: [
          // <custom:ConfiguratorCanMatchGuards>
          // </custom:ConfiguratorCanMatchGuards>
        ],
        canActivate: [
          // <custom:ConfiguratorCanActivateGuards>
          // </custom:ConfiguratorCanActivateGuards>
        ],
        canActivateChild: [
          // <custom:ConfiguratorCanActivateChildGuards>
          // </custom:ConfiguratorCanActivateChildGuards>
        ],
        canDeactivate: [
          // <custom:ConfiguratorCanDeactivateGuards>
          // </custom:ConfiguratorCanDeactivateGuards>
        ],
        // <custom:ConfiguratorRouteMetadata>
        // </custom:ConfiguratorRouteMetadata>
        component: ConfiguratorComponent,
      },
      {
        path: 'start',
        data: {
          // CAEP page coordinates for the dev-mode inspector overlay.
          caep: { application: 'storefront', domain: 'catalog', scenario: 'frame-configurator', state: 'start', c4Id: '94e7856b-2956-fc0f-11cb-1ab473d13f54' },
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
      scenario: 'frame-configurator'
    })
  }
];
