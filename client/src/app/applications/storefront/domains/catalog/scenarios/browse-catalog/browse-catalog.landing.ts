/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/scenario.landing.component.ejs */
// @c4-id: fc64e2c7-19aa-903e-9861-c5e37709d392 (scenario)
// <custom:imports>
import { Component } from '@angular/core';
import { BaseLandingComponent } from '@caep/ng-core';
import { CaepBannerComponent } from "@caep/ng-ui-kit";
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'browse-catalog-landing',
  imports: [
    // <custom:componentImports>
    CaepBannerComponent
    // </custom:componentImports>
  ],
  templateUrl: './browse-catalog.landing.html',
  styleUrl: './browse-catalog.landing.scss',
  // <custom:componentMetadata>
  // </custom:componentMetadata>
})
// <custom:componentImplementation>
export class BrowseCatalogLandingComponent extends BaseLandingComponent {
  protected override async onInit() {
    super.onInit();
  }
}
// </custom:componentImplementation>
