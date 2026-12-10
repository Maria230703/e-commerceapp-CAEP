import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

/**
 * Day/night button of the top bar: a sun in day mode, a crescent moon in night mode.
 * §REQ:LYT-THM-TGGL-6FA3ZW §REQ:LYT-THM-TGGL-82GVHT §REQ:LYT-THM-TGGL-9NK3ZT §REQ:LYT-THM-TGGL-4B22BM §REQ:LYT-THM-TGGL-8WQKUQ
 */
@Component({
  selector: 'storefront-theme-toggle',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button class="control" type="button" data-test="theme" [attr.aria-label]="theme.toggleLabel()" (click)="theme.toggle()">
      @if (theme.theme() === 'dark') {
        <svg class="theme-icon theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      } @else {
        <svg class="theme-icon theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="12" cy="12" r="4" /><line x1="12" y1="5" x2="12" y2="2.5" /><line x1="16.95" y1="7.05" x2="18.72" y2="5.28" />
          <line x1="19" y1="12" x2="21.5" y2="12" /><line x1="16.95" y1="16.95" x2="18.72" y2="18.72" /><line x1="12" y1="19" x2="12" y2="21.5" />
          <line x1="7.05" y1="16.95" x2="5.28" y2="18.72" /><line x1="5" y1="12" x2="2.5" y2="12" /><line x1="7.05" y1="7.05" x2="5.28" y2="5.28" />
        </svg>
      }
    </button>
  `,
  styles: `
    :host { display: inline-flex; }
    .control { min-width: 44px; min-height: 44px; padding: 0 12px; display: inline-flex; align-items: center; justify-content: center; border: 1.5px solid var(--button-border-bar, #8A7F68); border-radius: 12px; background: transparent; color: var(--ink-bar, #2A2620); font: inherit; font-weight: 700; cursor: pointer; }
    .control:hover { background: var(--cream-hover); }
    .theme-icon { display: block; width: 24px; height: 24px; }
  `,
})
export class ThemeToggleComponent {
  /** Day/night mode of the site. */
  protected readonly theme = inject(ThemeService);
}
