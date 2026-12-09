/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/application.landing.component.ejs */
// @c4-id: 5b4fd28e-bd71-0b5a-c16e-81b3eca978ee (application)
// <custom:imports>
import { BaseLandingComponent } from '@caep/ng-core';
import { I18nPipe, LocaleService } from '@caep/ng-i18n';
import { Component, computed, inject, ViewEncapsulation } from '@angular/core';
import { CaepHorizontalLayoutComponent, CaepTextComponent, CaepVerticalLayoutComponent, DateTimeService } from "@caep/ng-ui-kit";
import { WeatherComponent } from './components/weather/weather.component';
// </custom:imports>
// <custom:componentDecorators>
// </custom:componentDecorators>
@Component({
  selector: 'storefront-landing',
  imports: [
    // <custom:componentImports>
    CaepHorizontalLayoutComponent,
    CaepVerticalLayoutComponent,
    CaepTextComponent,
    WeatherComponent,
    I18nPipe
    // </custom:componentImports>
  ],
  templateUrl: './storefront.landing.html',
  styleUrl: './storefront.landing.scss',
  // <custom:componentMetadata>
  encapsulation: ViewEncapsulation.None,
  host: {
    'class': 'caep-app-landing',
  }
  // </custom:componentMetadata>
})
// <custom:componentImplementation>
export class StorefrontLandingComponent extends BaseLandingComponent {
  protected readonly dateTimeService = inject(DateTimeService);
  private readonly _localeService = inject(LocaleService);
  // Reactive locale signal from LocaleService (synced with __caLocaleId__ token)
  protected readonly currentLocale = this._localeService.localeSignal();
  protected currentYear = new Date().getFullYear();
  // Computed date parts that react to locale changes
  protected readonly dayNumber = computed(() => {
    const locale = this.currentLocale();
    return new Date().getDate();
  });
  protected readonly dayName = computed(() => {
    const locale = this.currentLocale();
    return new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(new Date());
  });
  protected readonly monthName = computed(() => {
    const locale = this.currentLocale();
    return new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date()).toUpperCase();
  });
  protected readonly year = computed(() => {
    const locale = this.currentLocale();
    return new Date().getFullYear();
  });
  protected readonly currentDate = computed(() => {
    const locale = this.currentLocale();
    return this.dateTimeService.formatWithPreset(new Date(), 'long', undefined, locale);
  });
  protected override async onInit() {
    super.onInit();
  }
}
// </custom:componentImplementation>
