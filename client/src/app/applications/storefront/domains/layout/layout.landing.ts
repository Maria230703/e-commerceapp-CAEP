/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/domain.landing.component.ejs */
// @c4-id: 9cbb6e9f-309b-cdc3-20b7-ebbcba81d58e (domain)
// <custom:imports>
import { Component } from '@angular/core';
import { BaseLandingComponent } from '@caep/ng-core';
import { CaepBannerComponent } from "@caep/ng-ui-kit";
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'layout-landing',
  imports: [
    // <custom:componentImports>
    CaepBannerComponent
    // </custom:componentImports>
  ],
  templateUrl: './layout.landing.html',
  styleUrl: './layout.landing.scss',
  // <custom:componentMetadata>
  // </custom:componentMetadata>
})
// <custom:componentImplementation>
export class LayoutLandingComponent extends BaseLandingComponent {
  protected override async onInit() {
    super.onInit();
  }
}
// </custom:componentImplementation>
