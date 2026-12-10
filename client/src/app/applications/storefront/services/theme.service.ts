/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/services/application-service.ejs */
// @c4-id: dae8c412-d165-ac89-b962-8223d4468a96 (application-service)
// <custom:imports>
import { Injectable, signal } from '@angular/core';
// </custom:imports>
// <custom:models>
// </custom:models>
@Injectable({ providedIn: 'root' })
/**
 * Day/night theme held in browser local storage (key e-commerce-theme), applied to the html element before first paint.
 */
// <custom:className>
export class ThemeService {
  // </custom:className>
  // <custom:implementation>
  /** §REQ:THM-STT-56VW2P Local storage key holding the chosen mode: "light" or "dark". */
  private static readonly storageKey = 'e-commerce-theme';

  private readonly themeSignal = signal<'light' | 'dark'>(ThemeService.read());

  /** §REQ:THM-STT-9UGP28 Current mode, day ("light") unless the customer chose night. */
  public readonly theme = this.themeSignal.asReadonly();

  constructor() {
    this.apply(this.themeSignal());
  }

  /** §REQ:LYT-THM-TGGL-82GVHT Switches from day to night and back, remembers it and applies it to the page. */
  public toggle(): void {
    const next = this.themeSignal() === 'dark' ? 'light' : 'dark';
    this.themeSignal.set(next);
    try {
      localStorage.setItem(ThemeService.storageKey, next);
    } catch {
      // §REQ:THM-STT-5FB49E Blocked storage: the mode still changes, it is just not remembered.
    }
    this.apply(next);
  }

  /** §REQ:LYT-THM-TGGL-9NK3ZT Name of the button: it says where the tap leads. */
  public toggleLabel(): string {
    return this.themeSignal() === 'dark' ? 'Passa alla modalità giorno' : 'Passa alla modalità notte';
  }

  private apply(theme: 'light' | 'dark'): void {
    document.documentElement.dataset['theme'] = theme;
  }

  /** §REQ:THM-STT-5FB49E An unreadable or unknown stored value, or blocked storage, means day mode. */
  private static read(): 'light' | 'dark' {
    try {
      return localStorage.getItem(ThemeService.storageKey) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  }
  // </custom:implementation>
}
