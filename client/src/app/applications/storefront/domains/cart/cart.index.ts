/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/domain.index.component.ejs */
// @c4-id: eae309a5-28b6-9daf-c534-25d2b91bfa0d (domain)
// <custom:imports>
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BaseIndexComponent } from '@caep/ng-core';
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'cart-index',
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
  templateUrl: './cart.index.html',
  styleUrl: './cart.index.scss',
  providers: [
    // <custom:providers>
    // </custom:providers>
  ],
  // <custom:componentMetadata>
  // </custom:componentMetadata>
})
export class CartIndexComponent extends BaseIndexComponent {
  // <custom:componentImplementation>
  protected override async onInit() {
    super.onInit();
  }
  // </custom:componentImplementation>
}
