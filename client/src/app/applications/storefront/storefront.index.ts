/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/application.index.component.ejs */
// @c4-id: 5b4fd28e-bd71-0b5a-c16e-81b3eca978ee (application)
// <custom:imports>
import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { BaseIndexComponent } from '@caep/ng-core';
import { CaepMessageDialogComponent } from '@caep/ng-ui-kit';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { AnnouncementBarComponent } from './components/announcement-bar/announcement-bar.component';
import { SiteHeaderComponent } from './components/site-header/site-header.component';
import { SiteFooterComponent } from './components/site-footer/site-footer.component';
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'storefront-index',
  imports: [
    RouterOutlet,
    // <custom:componentImports>
    CaepMessageDialogComponent,
    AnnouncementBarComponent,
    SiteHeaderComponent,
    SiteFooterComponent
    // </custom:componentImports>
  ],
  host: {
    'caep-role': 'index'
    // <custom:hostAttributes>
    // </custom:hostAttributes>
  },
  templateUrl: './storefront.index.html',
  styleUrl: './storefront.index.scss',
  providers: [
    // <custom:providers>
    // </custom:providers>
  ],
  // <custom:componentMetadata>
  // </custom:componentMetadata>
})
export class StorefrontIndexComponent extends BaseIndexComponent {
  // <custom:componentImplementation>
  protected readonly router = inject(Router);
  /** True on the home page (catalogue), where the footer carries the purpose notice. */
  protected readonly isLandingPage = toSignal(
    this.router.events.pipe(map(() => this.isHome())),
    { initialValue: this.isHome() }
  );
  /** §REQ:FVRT-OVRV-2TC9QW True on the Preferiti page, whose footer also shows "Richiedi un reso". */
  protected readonly isFavouritesPage = toSignal(
    this.router.events.pipe(map(() => this.isFavourites())),
    { initialValue: this.isFavourites() }
  );
  protected override async onInit() {
    super.onInit();
  }
  private isFavourites(): boolean {
    const path = this.router.url.split('?')[0].replace(/\/$/, '');
    return path === '/storefront/favourites/favourites-overview/favourites' || path === '/storefront/returns/return-request/lookup';
  }
  private isHome(): boolean {
    const path = this.router.url.split('?')[0].replace(/\/$/, '');
    return path === '/storefront' || path === '/storefront/catalog/browse-catalog/catalog';
  }
  // </custom:componentImplementation>
}
