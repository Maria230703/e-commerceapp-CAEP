/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/services/application-service.ejs */
// @c4-id: 67c9b951-d9c6-5f33-8af0-7a2ebcad70ad (application-service)
// <custom:imports>
import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { DomTranslator } from './language/dom-translator';
import { LANGUAGE_CODES, isLanguage, translate, type Language } from './language/translator';
// </custom:imports>
// <custom:models>
const STORAGE_KEY = 'e-commerce-language';
const HTML_LANG: Record<Language, string> = { ita: 'it', eng: 'en', esp: 'es' };
// </custom:models>
@Injectable({ providedIn: 'root' })
/**
 * Site language held in browser local storage (key e-commerce-language): current language, translation of every built text through a dictionary keyed by the Italian text, html lang.
 */
// <custom:className>
export class LanguageService {
  // </custom:className>
  // <custom:implementation>
  // §REQ:LNGG-STT-2S5G8U Italian when nothing valid is stored; §REQ:LNGG-STT-7KKDCJ the choice is kept under e-commerce-language.
  readonly language = signal<Language>('ita');
  readonly code = computed(() => LANGUAGE_CODES[this.language()]);

  private readonly translator = typeof document === 'undefined' ? undefined : new DomTranslator(document.body);
  private readonly title = typeof document === 'undefined' ? '' : document.title;

  constructor() {
    this.language.set(this.read());
    this.apply();
    this.translator?.start(this.language());
    inject(DestroyRef).onDestroy(() => this.translator?.stop());
  }

  /** §REQ:LYT-LNGG-SWTC-7E2GJ5 Changes the language of the whole site at once and remembers it. */
  choose(language: Language): void {
    if (!isLanguage(language)) return;
    this.language.set(language);
    this.store(language);
    this.apply();
    this.translator?.setLanguage(language);
  }

  /** §REQ:LNGG-STT-8DN3DY Translates a text that is not in a template. */
  t(text: string): string {
    return translate(text, this.language());
  }

  private apply(): void {
    if (typeof document === 'undefined') return;
    // §REQ:LNGG-STT-9W3XHW html lang and the tab title follow the language.
    document.documentElement.lang = HTML_LANG[this.language()];
    document.title = translate(this.title, this.language());
  }

  // §REQ:LNGG-STT-597NRA A value that is not ita, eng or esp, or a storage that is not available, leaves Italian.
  private read(): Language {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return isLanguage(stored) ? stored : 'ita';
    } catch {
      return 'ita';
    }
  }

  private store(language: Language): void {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // The choice holds for this visit only.
    }
  }
  // </custom:implementation>
}
