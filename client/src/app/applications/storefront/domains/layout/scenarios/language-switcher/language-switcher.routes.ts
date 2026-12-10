/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/routes.ejs */
// @c4-id: 4dc026ed-b582-bbd1-cfac-167b7b6b6c6b (scenario)
import { LanguageSwitcherDelegatesService } from './services/language-switcher.delegates';
import { languageSwitcherGuard } from './guards/language-switcher.guard';
import { LanguageSwitcherIndexComponent } from './language-switcher.index';
import { LanguageSwitcherLandingComponent } from './language-switcher.landing';
// <custom:imports>
import { importProvidersFrom } from '@angular/core';
import { Routes } from '@angular/router';
import { NavigationManagerService, PROXY_DELEGATES } from '@caep/ng-core';
// </custom:imports>
export const LANGUAGE_SWITCHER_ROUTES: Routes = [
  {
    path: '',
    component: LanguageSwitcherIndexComponent,
    canMatch: [
      languageSwitcherGuard,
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
      caep: { application: 'storefront', domain: 'layout', scenario: 'language-switcher', c4Id: '4dc026ed-b582-bbd1-cfac-167b7b6b6c6b' },
      // <custom:routeData>
      // </custom:routeData>
    },
    // <custom:routeMetadata>
    // </custom:routeMetadata>
    providers: [
      LanguageSwitcherDelegatesService,
      { provide: PROXY_DELEGATES, useExisting: LanguageSwitcherDelegatesService },
      // <custom:providers>
      // </custom:providers>
    ],
    children: [
      // <custom:routes>
      // </custom:routes>
      { path: '', component: LanguageSwitcherLandingComponent },
    ],
    ...NavigationManagerService.instance.getRoutesByMeta({
      application: 'storefront',
      domain: 'layout',
      scenario: 'language-switcher'
    })
  }
];
