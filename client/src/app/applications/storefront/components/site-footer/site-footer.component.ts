import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { StoreNavigationService } from '../../services/store-navigation.service';

/**
 * Footer of every page: the returns links, and on the home page the purpose notice.
 * §REQ:LYT-HDR-AND-LYT-35G6TP §REQ:FVRT-OVRV-2TC9QW
 */
@Component({
  selector: 'storefront-site-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <nav class="links" aria-label="Informazioni">
        <a class="link" href="/storefront/returns/returns-info/info" (click)="onInfo($event)">Resi e recesso</a>
        @if (landing() || returnLink()) {
          <a class="link" href="/storefront/returns/return-request/lookup" (click)="onRequest($event)">Richiedi un reso</a>
        }
      </nav>
      @if (landing()) {
        <p class="text" data-test="notice">Il sito è stato realizzato a scopo formativo e di creazione di un portfolio personale. Ogni articolo è stato creato tramite generazione di immagini con Gemini. Nessun acquisto reale può essere effettuato.</p>
      }
    </footer>
  `,
  styles: `
    .footer { display: block; width: calc(100% - 48px); max-width: 1232px; margin: 8px auto 0; padding: 12px 0 32px; border-top: 1px solid var(--border); }
    .links { display: flex; justify-content: center; gap: 16px; }
    .link { display: inline-flex; align-items: center; min-height: 44px; padding: 0 8px; color: var(--text); font-weight: 700; text-decoration: underline; }
    .text { max-width: 760px; margin: 0 auto; color: var(--muted); font-size: .9rem; font-weight: 400; line-height: 1.6; text-align: center; }
  `,
})
export class SiteFooterComponent {
  private readonly navigation = inject(StoreNavigationService);

  /** §REQ:RTRN-INFO-9E45R4 Opens the information page "Resi e recesso". */
  protected onInfo(event: Event): void {
    event.preventDefault();
    void this.navigation.toReturnsInfo();
  }

  /** §REQ:RTRN-RTRN-RQST-7FR54D Opens step 1 of the return request. */
  protected onRequest(event: Event): void {
    event.preventDefault();
    void this.navigation.toReturnRequest();
  }

  /** True on the home page, where the purpose notice closes the page. */
  public readonly landing = input(false);
  /** §REQ:FVRT-OVRV-2TC9QW §REQ:RTRN-RTRN-RQST-7FR54D True on the Preferiti and request pages, which show "Richiedi un reso" without the purpose notice. */
  public readonly returnLink = input(false);
}
