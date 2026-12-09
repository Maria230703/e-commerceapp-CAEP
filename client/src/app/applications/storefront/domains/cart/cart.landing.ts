/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/domain.landing.component.ejs */
// @c4-id: eae309a5-28b6-9daf-c534-25d2b91bfa0d (domain)
// <custom:imports>
import { Component } from '@angular/core';
import { BaseLandingComponent } from '@caep/ng-core';
import { CaepBannerComponent } from "@caep/ng-ui-kit";
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'cart-landing',
  imports: [
    // <custom:componentImports>
    CaepBannerComponent
    // </custom:componentImports>
  ],
  templateUrl: './cart.landing.html',
  styleUrl: './cart.landing.scss',
  // <custom:componentMetadata>
  // </custom:componentMetadata>
})
// <custom:componentImplementation>
export class CartLandingComponent extends BaseLandingComponent {
  protected override async onInit() {
    super.onInit();
  }
}
// </custom:componentImplementation>
