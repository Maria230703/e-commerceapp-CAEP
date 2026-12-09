/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/app.routes.ejs */
// @c4-id: 08187148-a2fc-d37f-f2ea-005c29b1865d (web-application)
// <custom:imports>
import { Routes } from '@angular/router';
// </custom:imports>
/**
 * Web application routes.
 * Each top-level route loads a feature module that declares the domain states.
 * The feature modules are lazy-loaded on demand.
 */
export const APP_ROUTES: Routes = [
  {
    path: 'storefront',
    // <custom:StorefrontRouteConfig>
    // </custom:StorefrontRouteConfig>
    loadChildren: () =>
      import('./applications/storefront/storefront.routes')
        .then(m => m.STOREFRONT_ROUTES),
    providers: [
      // <custom:storefrontProviders>
      // </custom:storefrontProviders>
    ],
  },
  // <custom:defaultApplication>
  { path: '', redirectTo: '/storefront', pathMatch: 'full' },
  { path: '**', redirectTo: '/storefront' }
  // </custom:defaultApplication>
  // <custom:routes>
  // </custom:routes>
];
