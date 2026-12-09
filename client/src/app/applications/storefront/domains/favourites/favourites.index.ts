/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/domain.index.component.ejs */
// @c4-id: d94119ed-6b18-cd9c-8978-37ae43f12a59 (domain)
// <custom:imports>
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BaseIndexComponent } from '@caep/ng-core';
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'favourites-index',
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
  templateUrl: './favourites.index.html',
  styleUrl: './favourites.index.scss',
  providers: [
    // <custom:providers>
    // </custom:providers>
  ],
  // <custom:componentMetadata>
  // </custom:componentMetadata>
})
export class FavouritesIndexComponent extends BaseIndexComponent {
  // <custom:componentImplementation>
  protected override async onInit() {
    super.onInit();
  }
  // </custom:componentImplementation>
}
