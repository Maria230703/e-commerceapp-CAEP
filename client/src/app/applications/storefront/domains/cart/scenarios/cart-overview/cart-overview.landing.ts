/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/scenario.landing.component.ejs */
// @c4-id: ddeb8a31-22d7-3618-42e6-7fd6170ad86b (scenario)
// <custom:imports>
import { Component } from '@angular/core';
import { BaseLandingComponent } from '@caep/ng-core';
import { CaepBannerComponent } from "@caep/ng-ui-kit";
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'cart-overview-landing',
  imports: [
    // <custom:componentImports>
    CaepBannerComponent
    // </custom:componentImports>
  ],
  templateUrl: './cart-overview.landing.html',
  styleUrl: './cart-overview.landing.scss',
  // <custom:componentMetadata>
  // </custom:componentMetadata>
})
// <custom:componentImplementation>
export class CartOverviewLandingComponent extends BaseLandingComponent {
  protected override async onInit() {
    super.onInit();
  }
}
// </custom:componentImplementation>
