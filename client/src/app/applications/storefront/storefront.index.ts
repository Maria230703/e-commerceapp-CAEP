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
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { BaseIndexComponent } from '@caep/ng-core';
import { I18nPipe, LocaleService } from '@caep/ng-i18n';
import {
  CaepShellComponent,
  CaepMessagesComponent,
  CaepHorizontalLayoutComponent,
  CaepVerticalLayoutComponent,
  CaepIconComponent,
  CaepButtonComponent,
  CaepSelectComponent,
  CaepMessageDialogComponent,
  LightDarkService
} from '@caep/ng-ui-kit';
import { CaepSideMenuService, SideMenuComponent, ShellBreadcrumbComponent } from '@caep/ng-shell';
import { PageHeaderComponent } from './components/page-header';
import { ThemeSelectorComponent } from './components/theme-selector/theme-selector.component';
import { WeatherComponent } from './components/weather/weather.component';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FormsModule } from '@angular/forms';
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'storefront-index',
  imports: [
    RouterOutlet,
    // <custom:componentImports>
    CaepShellComponent,
    CaepMessagesComponent,
    CaepHorizontalLayoutComponent,
    CaepVerticalLayoutComponent,
    CaepIconComponent,
    SideMenuComponent,
    CaepButtonComponent,
    ThemeSelectorComponent,
    CaepSelectComponent,
    FormsModule,
    I18nPipe,
    CaepMessageDialogComponent,
    PageHeaderComponent,
    WeatherComponent,
    ShellBreadcrumbComponent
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
  protected title = 'Storefront';
  protected version = '1.0.0';
  protected readonly menuService = inject(CaepSideMenuService);
  protected readonly router = inject(Router);
  protected lightDarkService = inject(LightDarkService);
  private readonly localeService = inject(LocaleService);
  protected readonly languages = ['en', 'it'];
  protected readonly selectedLanguage = signal('en');
  protected readonly isLandingPage = toSignal(
    this.router.events.pipe(
      map(() => this.router.url === '/storefront' || this.router.url === '/storefront/')
    ),
    { initialValue: this.router.url === '/storefront' || this.router.url === '/storefront/' }
  );
  protected logoPath = 'assets/images/logo.svg';
  constructor() {
    super();
    this.menuService.menuMode.set('narrow');
    this.menuService.set({
      id: 'home',
      label: 'Home',
      icon: 'home fa-light',
      link: {
        url: {
          application: 'storefront'
        },
      }
    });
    this.selectedLanguage.set(this.localeService.getLocale());
  }
  protected override async onInit() {
    super.onInit();
  }
  exit(): void {
    // Implement your exit logic here, e.g., navigate to a logout page or clear session
  }
  home(): void {
    this.router.navigateByUrl('/');
  }
  protected onLanguageChange(lang: string): void {
    this.selectedLanguage.set(lang);
    localStorage.setItem('caep-lang', lang);
    this.localeService.setLocale(lang);
  }
  // </custom:componentImplementation>
}
