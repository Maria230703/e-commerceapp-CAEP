/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: 75101dd6-c4d3-a753-ec5f-1ca3a2aa4626 (scenario)
import { ThemeToggleDelegatesService } from './services/theme-toggle.delegates';
import { themeToggleGuard } from './guards/theme-toggle.guard';
import { ThemeToggleIndexComponent } from './theme-toggle.index';
import { ThemeToggleLandingComponent } from './theme-toggle.landing';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const THEME_TOGGLE_ROUTES: Routes = [
  {
    path: '',
    component: ThemeToggleIndexComponent,
    canMatch: [
      themeToggleGuard,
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
      caep: { application: 'storefront', domain: 'layout', scenario: 'theme-toggle', c4Id: '75101dd6-c4d3-a753-ec5f-1ca3a2aa4626' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      ThemeToggleDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: ThemeToggleDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      // </custom:routes>
      { path: '', component: ThemeToggleLandingComponent },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront',
      domain: 'layout',
      scenario: 'theme-toggle'
    })
  }
];
