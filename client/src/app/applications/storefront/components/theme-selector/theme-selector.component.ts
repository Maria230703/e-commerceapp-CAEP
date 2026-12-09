/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/components/theme-selector/theme-selector.component.ejs */
// @c4-id: 5b4fd28e-bd71-0b5a-c16e-81b3eca978ee (application)
import { AppTheme } from '../../../../themes/app.theme';
import { usePreset } from '@openng/optimus-ui-themes';
import Aura from '@openng/optimus-ui-themes/aura';
import Lara from '@openng/optimus-ui-themes/lara';
import Material from '@openng/optimus-ui-themes/material';
import Nora from '@openng/optimus-ui-themes/nora';
// <custom:imports>
import { CupertinoTheme, extendCaepTheme, RedmondTheme } from '@caep/ng-themes';
import { CaepButtonComponent, CaepIconComponent, CaepOverlayDirective, CaepTooltipDirective } from '@caep/ng-ui-kit';
import { I18nPipe } from '@caep/ng-i18n';
import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
// </custom:imports>
/**
 * Component responsible for allowing the user to select the theme of the application.
 * The selected theme is saved in the local storage and applied on application load.
 */
@Component({
  selector: 'eshop-theme-selector',
  standalone: true,
  imports: [
    CaepButtonComponent,
    CaepOverlayDirective,
    CaepTooltipDirective,
    FormsModule,
    I18nPipe,
    // <custom:componentImports>
    // </custom:componentImports>
  ],
  host: {
    style: 'display: flex'
  },
  templateUrl: './theme-selector.component.html',
  styleUrl: './theme-selector.component.scss',
  // <custom:componentDecorator>
  // </custom:componentDecorator>
})
export class ThemeSelectorComponent implements OnInit {
  // <custom:properties>
  // </custom:properties>
  public ngOnInit(): void {
    // <custom:onInit>
    // Set the initial theme based on local storage
    const savedTheme = localStorage.getItem('theme') || 'Cupertino';
    this.selectedTheme = this.themes.find((theme) => theme.name === savedTheme);
    this.onThemeChange(this.selectedTheme);
    // </custom:onInit>
  }
  protected themes = [
    { name: 'Aura', base: Aura, ext: AppTheme },
    { name: 'Lara', base: Lara, ext: AppTheme },
    { name: 'Material', base: Material, ext: AppTheme },
    { name: 'Nora', base: Nora, ext: AppTheme },
    { name: 'Redmond', base: Aura, ext: [RedmondTheme, AppTheme] },
    { name: 'Cupertino', base: Aura, ext: [CupertinoTheme, AppTheme] },
    // <custom:themes>
    // </custom:themes>
  ];
  /**
   * The currently selected theme.
   */
  protected selectedTheme: any;
  /**
   * Handles the theme change event.
   * @param theme The selected theme object.
   */
  protected onThemeChange(theme: any): void {
    // <custom:onThemeChange>
    this.selectedTheme = theme;
    const preset = extendCaepTheme(theme.ext, theme.base);
    usePreset(preset);
    // save theme in local storage
    localStorage.setItem('theme', theme.name);
    // </custom:onThemeChange>
  }
  // <custom:methods>
  // </custom:methods>
}
