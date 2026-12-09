/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/app.config.ejs */
// @c4-id: 08187148-a2fc-d37f-f2ea-005c29b1865d (web-application)
import { APP_ROUTES } from './app.routes';
import { environment } from '../environments/environment';
import { provideUiKit } from '@caep/ng-ui-kit';
import { CaepIconSets } from '@caep/ng-icons';
import { CupertinoTheme } from '@caep/ng-themes';
import { provideFormDesigner, provideFormPersistenceService } from '@caep/ng-form-designer';
import { provideFormDesignerElementsI18n, CAEP_FORM_ELEMENTS } from '@caep/ng-form-designer-elements';
import { CommandManagerService } from '@caep/ng-command-pattern';
import { NavigationService } from '@caep/ng-core';
import { provideFormDesignerMcp } from '@caep/ng-form-designer-copilot';
// <custom:imports>
import { ApplicationConfig, provideZoneChangeDetection, inject } from '@angular/core';
import { provideCaep } from '@caep/ng-core';
import { I18nLoader } from '@caep/ng-i18n';
import { forkJoin, map } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { provideShell } from '@caep/ng-shell';
import { provideUIKitAspects } from '@caep/ng-forms';
// </custom:imports>
// <custom:i18nLoader>
class StorefrontI18nLoader implements I18nLoader {
  private readonly _http = inject(HttpClient);
  getTranslation(lang: string) {
    return forkJoin([
      this._http.get(`assets/i18n/enums/${lang}.json`),
      this._http.get(`assets/i18n/${lang}.json`)
    ]).pipe(map(([enums, app]) => ({ ...enums, ...app })));
  }
}
// </custom:i18nLoader>
export const appConfig: ApplicationConfig = {
  providers: [
    // <custom:providersStart>
    // </custom:providersStart>
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideCaep({
      routes: APP_ROUTES,
      i18n: {
        // <custom:i18nConfig>
        defaultLocale: 'en',
        availableLangs: ['en', 'it'],
        loader: StorefrontI18nLoader,
        getCurrentLocale: () => localStorage.getItem('caep-lang') ?? 'en'
        // </custom:i18nConfig>
      },
      http: {
        // <custom:httpConfig>
        apiBaseUrl: '/api',
        includeTimingHeader: true,
        exclude: ['assets', 'public/']
        // </custom:httpConfig>
      },
      preloadNamespaces: [
        // <custom:preloadNamespaces>
        // </custom:preloadNamespaces>
      ],
      signalr: {
        hostUrl: environment.signalr
      },
      // <custom:caepConfig>
      // </custom:caepConfig>
      extraProviders: [
        // <custom:extraProviders>
        // </custom:extraProviders>
      ],
    }),
    provideFormDesigner({
      formElements: [
        ...CAEP_FORM_ELEMENTS
        // <custom:formElementsConfig>
        // </custom:formElementsConfig>
      ],
      icons: {
        defaultIconSet: CaepIconSets.FONT_AWESOME_V5_FREE,
        // <custom:formDesignerIconsConfig>
        // </custom:formDesignerIconsConfig>
      },
      scriptContext: {
        symbols: [
          {
            kind: 'value',
            name: '$commands',
            type: 'CommandManagerService',
            resolve: () => inject(CommandManagerService)
          },
          {
            kind: 'value',
            name: '$navigation',
            type: 'NavigationService',
            resolve: () => inject(NavigationService)
          },
          // <custom:symbolsScriptContext>
          // </custom:symbolsScriptContext>
        ],
      },
      // <custom:formDesignerConfig>
      formUpgradeApiUrl: environment.nexusApi + "/api/"
      // </custom:formDesignerConfig>
    }),
    provideUiKit(
      {
        theme: {
          preset: [CupertinoTheme],
          // <custom:themeConfig>
          // </custom:themeConfig>
        },
        icons: {
          defaultIconSet: CaepIconSets.FONT_AWESOME_V5_FREE,
          // <custom:iconsConfig>
          // </custom:iconsConfig>
        }
        // <custom:uiKitConfig>
        // </custom:uiKitConfig>
      }
    ),
    provideFormDesignerElementsI18n(),
    provideFormPersistenceService(),
    ...(!environment.production ? [provideFormDesignerMcp()] : []),
    // <custom:providersEnd>
    provideUIKitAspects(),
    provideShell(),
    // </custom:providersEnd>
  ]
};
