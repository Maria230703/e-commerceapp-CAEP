/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/scenario.landing.component.ejs */
// @c4-id: f64c4fdd-c25b-3ada-007d-14910b43a279 (scenario)
// <custom:imports>
import { Component } from '@angular/core';
import { BaseLandingComponent } from '@caep/ng-core';
import { CaepBannerComponent } from "@caep/ng-ui-kit";
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'favourites-overview-landing',
  imports: [
    // <custom:componentImports>
    CaepBannerComponent
    // </custom:componentImports>
  ],
  templateUrl: './favourites-overview.landing.html',
  styleUrl: './favourites-overview.landing.scss',
  // <custom:componentMetadata>
  // </custom:componentMetadata>
})
// <custom:componentImplementation>
export class FavouritesOverviewLandingComponent extends BaseLandingComponent {
  protected override async onInit() {
    super.onInit();
  }
}
// </custom:componentImplementation>
