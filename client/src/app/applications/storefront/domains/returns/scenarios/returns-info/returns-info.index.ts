/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/scenario.index.component.ejs */
// @c4-id: f26cdd57-7702-27f0-4bbe-84be19eb550b (scenario)
// <custom:imports>
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BaseIndexComponent } from '@caep/ng-core';
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'returns-info-index',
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
  templateUrl: './returns-info.index.html',
  styleUrl: './returns-info.index.scss',
  providers: [
    // <custom:providers>
    // </custom:providers>
  ],
  // <custom:componentMetadata>
  // </custom:componentMetadata>
})
export class ReturnsInfoIndexComponent extends BaseIndexComponent {
  // <custom:componentImplementation>
  protected override async onInit() {
    super.onInit();
  }
  // </custom:componentImplementation>
}
