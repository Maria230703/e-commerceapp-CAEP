/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/scenario.index.component.ejs */
// @c4-id: dda68ea8-1b8d-bab5-b1da-3abc1ba97889 (scenario)
// <custom:imports>
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BaseIndexComponent } from '@caep/ng-core';
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'order-confirmation-index',
  imports: [
    RouterOutlet,
    // <custom:componentImports>
    // </custom:componentImports>
  ],
  host: {
    'caep-role': 'index'
    // <custom:hostAttributes>
    // </custom:hostAttributes>
  },
  templateUrl: './order-confirmation.index.html',
  styleUrl: './order-confirmation.index.scss',
  providers: [
    // <custom:providers>
    // </custom:providers>
  ],
  // <custom:componentMetadata>
  // </custom:componentMetadata>
})
export class OrderConfirmationIndexComponent extends BaseIndexComponent {
  // <custom:componentImplementation>
  protected override async onInit() {
    super.onInit();
  }
  // </custom:componentImplementation>
}
