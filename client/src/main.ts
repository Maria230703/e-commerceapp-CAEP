/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/main.ejs */
// @c4-id: 08187148-a2fc-d37f-f2ea-005c29b1865d (web-application)
import 'reflect-metadata';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
// <custom:imports>
import { bootstrapApplication } from '@angular/platform-browser';
// </custom:imports>
bootstrapApplication(AppComponent, appConfig)
  // <custom:bootstrap>
  // </custom:bootstrap>
  .catch((err) => console.error(err));
