/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/domain.index.component.ejs */
// @c4-id: 831f7d5d-9f04-c42e-5f0a-237621ae3741 (domain)
// <custom:imports>
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BaseIndexComponent } from '@caep/ng-core';
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'catalog-index',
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
  templateUrl: './catalog.index.html',
  styleUrl: './catalog.index.scss',
  providers: [
    // <custom:providers>
    // </custom:providers>
  ],
  // <custom:componentMetadata>
  // </custom:componentMetadata>
})
export class CatalogIndexComponent extends BaseIndexComponent {
  // <custom:componentImplementation>
  protected override async onInit() {
    super.onInit();
  }
  // </custom:componentImplementation>
}
