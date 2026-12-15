import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher.component';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';

/**
 * Top bar of every page: the first-purchase coupon message in the centre, language and day/night
 * buttons on the right. It scrolls away with the page.
 * §REQ:LYT-HDR-AND-LYT-5UXHU7 §REQ:LYT-CPN-BNNR-768NH5 §REQ:LYT-CPN-BNNR-9AQAGJ §REQ:LYT-CPN-BNNR-8B2X28
 * §REQ:LYT-CPN-BNNR-8AFABW §REQ:LYT-CPN-BNNR-4BJ9PS §REQ:LYT-CPN-BNNR-59CTKZ
 */
@Component({
  selector: 'storefront-announcement-bar',
  standalone: true,
  imports: [LanguageSwitcherComponent, ThemeToggleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bar">
      <div class="inner">
        <span aria-hidden="true"></span>
        <p class="message" data-test="message">
          <span>Primo acquisto: -10% con</span>
          <span class="code-wrap">
            <button class="code" type="button" data-test="code" aria-label="Copia codice sconto"
              aria-describedby="coupon-tip" (click)="copy()" (mouseleave)="reset()" (blur)="reset()">{{ code }}</button>
            <span id="coupon-tip" class="tip" [class.confirm]="feedback() !== 'idle'" role="tooltip" data-test="tip">
              @if (feedback() === 'copied') {
                <svg class="tick" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="m3 8 3.2 3.2L13 4.5" /></svg>
              }
              <span>{{ tipText() }}</span>
            </span>
          </span>
        </p>
        <div class="actions">
          <storefront-language-switcher />
          <storefront-theme-toggle />
        </div>
      </div>
      <p class="visually-hidden" role="status" aria-live="polite" data-test="live">{{ live() }}</p>
    </div>
  `,
  styles: `
    .bar { position: relative; z-index: 60; background: var(--cream); color: var(--ink); border-bottom: 1px solid var(--cream-border); }
    .inner { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px; max-width: 1280px; margin: 0 auto; padding: 4px 24px; }
    .message { margin: 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; text-align: center; font-size: .95rem; }
    .actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; }
    .code-wrap { position: relative; display: inline-flex; }
    .code { display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; padding: 0 4px; border: 0; background: transparent; color: var(--ink); font: inherit; font-weight: 700; text-decoration: underline dashed; text-underline-offset: 4px; cursor: pointer; }
    .tip { position: absolute; top: calc(100% + 2px); left: 50%; z-index: 70; display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border-radius: 6px; background: #1f1e1b; color: #fff; font-size: 12px; font-weight: 400; white-space: nowrap; opacity: 0; visibility: hidden; transform: translateX(-50%); pointer-events: none; }
    .tip::before { content: ''; position: absolute; bottom: 100%; left: 50%; margin-left: -5px; border-left: 5px solid transparent; border-right: 5px solid transparent; border-bottom: 5px solid #1f1e1b; }
    .code-wrap:hover .tip, .code-wrap:focus-within .tip, .tip.confirm { opacity: 1; visibility: visible; }
    .tick { width: 12px; height: 12px; fill: none; stroke: #fff; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .control { min-width: 44px; min-height: 44px; padding: 0 12px; display: inline-flex; align-items: center; justify-content: center; border: 1.5px solid var(--button-border-bar, #8A7F68); border-radius: 12px; background: transparent; color: var(--ink); font: inherit; font-weight: 700; letter-spacing: .08em; cursor: pointer; }
    .control:hover { background: var(--cream-hover); }
    .sun { display: block; width: 24px; height: 24px; }
    .visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
    @media (max-width: 700px) { .inner { grid-template-columns: 1fr; } .actions { justify-content: center; } }
  `,
})
export class AnnouncementBarComponent {
  /** The only coupon the site knows. Temporary constant until the coupon requirements read it from the Orders service. */
  protected readonly code = 'FirstPurchase';
  /** idle: "Copia codice", copied: "Copiato", failed: "Copia non riuscita". */
  protected readonly feedback = signal<'idle' | 'copied' | 'failed'>('idle');
  protected readonly live = signal('');

  /** Text of the tip below the code. */
  protected tipText(): string {
    const f = this.feedback();
    return f === 'copied' ? 'Copiato' : f === 'failed' ? 'Copia non riuscita' : 'Copia codice';
  }

  /** §REQ:LYT-CPN-BNNR-8AFABW §REQ:LYT-CPN-BNNR-4BJ9PS Copies the code, with a hidden-textarea fallback when the clipboard refuses. */
  protected async copy(): Promise<void> {
    let ok = false;
    try {
      await navigator.clipboard.writeText(this.code);
      ok = true;
    } catch {
      ok = this.legacyCopy();
    }
    this.feedback.set(ok ? 'copied' : 'failed');
    this.live.set(ok ? 'Codice copiato' : '');
  }

  /** Back to "Copia codice" when the pointer or the focus leaves the code. */
  protected reset(): void {
    this.feedback.set('idle');
    this.live.set('');
  }

  private legacyCopy(): boolean {
    const area = document.createElement('textarea');
    area.value = this.code;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      document.body.removeChild(area);
    }
  }
}
