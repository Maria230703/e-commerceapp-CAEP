import { ChangeDetectionStrategy, Component, ElementRef, HostListener, inject, signal, viewChild } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { LANGUAGE_MENU, LANGUAGE_NAMES, type Language } from '../../services/language/translator';

/**
 * Language button of the top bar: it shows the code of the current language and opens a small menu with the two others.
 * §REQ:LYT-LNGG-SWTC-9PJUER §REQ:LYT-LNGG-SWTC-2Y7N9Z §REQ:LYT-LNGG-SWTC-7E2GJ5 §REQ:LYT-LNGG-SWTC-6RVSAB
 * §REQ:LYT-LNGG-SWTC-3YU7UY §REQ:LYT-LNGG-SWTC-5XEZFV §REQ:LYT-LNGG-SWTC-4DHX94
 */
@Component({
  selector: 'storefront-language-switcher',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button #trigger class="control" type="button" data-test="language" aria-label="Lingua del sito" aria-haspopup="true"
      [attr.aria-expanded]="open()" (click)="toggle()">{{ language.code() }}</button>
    @if (open()) {
      <div class="menu" role="group" aria-label="Scegli la lingua" data-test="language-menu" (keydown.escape)="close(true)">
        @for (option of options(); track option) {
          <button class="option" type="button" data-test="language-option" (click)="choose(option)">{{ name(option) }}</button>
        }
      </div>
    }
  `,
  styles: `
    :host { position: relative; display: inline-flex; }
    .control { min-width: 44px; min-height: 44px; padding: 0 12px; display: inline-flex; align-items: center; justify-content: center; border: 1.5px solid var(--button-border-bar, #8A7F68); border-radius: 12px; background: transparent; color: var(--ink-bar, #2A2620); font: inherit; font-weight: 700; letter-spacing: .08em; cursor: pointer; }
    .control:hover { background: var(--cream-hover); }
    .menu { position: absolute; top: calc(100% + 4px); right: 0; z-index: 80; min-width: 160px; display: flex; flex-direction: column; gap: 2px; padding: 4px; background: var(--panel, #fff); border: 1px solid var(--border, #E2DED6); border-radius: 12px; box-shadow: 0 6px 18px rgba(0, 0, 0, .12); }
    .option { min-height: 44px; width: 100%; padding: 0 12px; display: flex; align-items: center; border: 0; border-radius: 8px; background: transparent; color: var(--ink, #2A2620); font: inherit; text-align: left; cursor: pointer; }
    .option:hover, .option:focus-visible { background: var(--panel-alt, #E3D6BB); }
  `,
})
export class LanguageSwitcherComponent {
  protected readonly language = inject(LanguageService);
  protected readonly open = signal(false);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** The two other languages, in the order of the requirement. */
  protected options(): Language[] {
    return LANGUAGE_MENU[this.language.language()];
  }

  /** A language named in the current one. */
  protected name(option: Language): string {
    return LANGUAGE_NAMES[this.language.language()][option];
  }

  protected toggle(): void {
    this.open.update((v) => !v);
  }

  protected choose(option: Language): void {
    this.language.choose(option);
    this.close(true);
  }

  protected close(returnFocus: boolean): void {
    this.open.set(false);
    if (returnFocus) this.trigger().nativeElement.focus();
  }

  /** §REQ:LYT-LNGG-SWTC-6RVSAB A tap outside closes the menu without changing anything. */
  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: Event): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }
}
