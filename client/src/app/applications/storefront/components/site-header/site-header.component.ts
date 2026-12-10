import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { FavouritesService } from '../../services/favourites.service';
import { StoreNavigationService } from '../../services/store-navigation.service';
import { CatalogSearchService } from '../../services/catalog-search.service';

/**
 * Second-row header, sticky on top of every page: logo, search, favourites heart and cart pill.
 * §REQ:LYT-HDR-AND-LYT-55U9UT §REQ:LYT-HDR-AND-LYT-6H562R §REQ:LYT-HDR-AND-LYT-6T94DY §REQ:LYT-HDR-AND-LYT-7YBETJ
 * §REQ:CART-OVRV-65FQ5E §REQ:CART-STT-389BX9 §REQ:LYT-HDR-AND-LYT-5WYKV4
 */
@Component({
  selector: 'storefront-site-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="site-header">
      <a class="brand" data-test="brand" href="/storefront" aria-label="E Shop, vai alla home" (click)="go($event, 'catalog')">
        <span class="logo" data-test="logo">E</span>
        <span class="eyebrow">Shop</span>
      </a>
      <div class="search">
        <input type="search" data-test="search" placeholder="Es. lampada, vaso..." aria-label="Cerca prodotto" [value]="search.query()"
          (input)="onSearch($any($event.target).value)" (keydown.enter)="onSearchEnter()" />
      </div>
      <div class="actions">
        @if (cart.notice(); as notice) {
          <div class="notice" data-test="cart-notice">
            <span>{{ notice.message }}</span>
            <a class="notice-link" data-test="cart-notice-link" href="/storefront/cart/cart-overview/cart" aria-label="Vedi carrello"
              (click)="go($event, 'cart')">{{ notice.linkLabel }}</a>
          </div>
        }
        <p class="visually-hidden" role="status" aria-live="polite" data-test="cart-notice-live">{{ cart.notice()?.message }}</p>
        <a class="icon-button" data-test="favourites" href="/storefront/favourites/favourites-overview/favourites" aria-label="Preferiti"
          (click)="go($event, 'favourites')">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg>
          @if (favourites.count() > 0) {
            <span class="badge dot" data-test="favourites-count">{{ favourites.count() }}</span>
          }
        </a>
        <a class="cart-pill" data-test="cart" href="/storefront/cart/cart-overview/cart" aria-label="Carrello" (click)="go($event, 'cart')">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.1a2 2 0 0 0 2-1.5L21.5 8H6" /></svg>
          <span>Carrello</span>
          <strong class="badge" data-test="cart-count">{{ cart.count() }}</strong>
        </a>
      </div>
    </header>
  `,
  styles: `
    :host { display: block; position: sticky; top: 0; z-index: 50; background: var(--bg); }
    .site-header { display: flex; align-items: center; gap: 16px; max-width: 1280px; margin: 0 auto; padding: 10px 24px; }
    .brand { display: inline-flex; align-items: center; gap: 12px; min-height: 44px; color: inherit; text-decoration: none; }
    .logo { width: 54px; height: 54px; display: grid; place-items: center; border-radius: 18px; border: 1px solid var(--cream-border); background: var(--cream); color: var(--ink); font-weight: 700; font-size: 1.6rem; box-shadow: var(--shadow); }
    .eyebrow { color: var(--muted); font-size: .7rem; text-transform: uppercase; letter-spacing: .12em; }
    .search { flex: 1; min-width: 0; }
    .search input { width: 100%; min-height: 44px; padding: 10px 14px; border: 1px solid var(--border); border-radius: 12px; background: var(--panel); color: var(--text); font: inherit; }
    .actions { display: flex; align-items: center; gap: 12px; }
    .icon-button { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 44px; min-width: 44px; height: 44px; border: 1.5px solid var(--button-border); border-radius: 50%; background: var(--panel); color: var(--text); text-decoration: none; }
    .icon { display: block; width: 22px; height: 22px; }
    .dot { position: absolute; top: -6px; right: -6px; }
    .cart-pill { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 6px 12px 6px 16px; border: 1px solid var(--cream-border); border-radius: 999px; background: var(--cream); color: var(--ink); font-weight: 700; text-decoration: none; }
    .cart-pill:hover { background: var(--cream-hover); }
    .badge { display: inline-grid; place-items: center; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 999px; background: var(--count-bg); color: var(--count-text); font-size: .75rem; font-weight: 700; line-height: 1; }
    .notice { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 6px 0 14px; border: 1px solid var(--cream-border); border-radius: 12px; background: var(--cream); color: var(--ink); font-size: .9rem; white-space: nowrap; }
    .notice-link { display: inline-flex; align-items: center; min-height: 44px; padding: 0 8px; color: var(--ink); font-weight: 700; text-decoration: underline; }
    .visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
    @media (max-width: 700px) { .site-header { flex-wrap: wrap; } .search { order: 3; flex: 1 1 100%; } }
  `,
})
export class SiteHeaderComponent {
  /** Cart held in the browser: count badge and add confirmation. */
  protected readonly cart = inject(CartService);
  /** Favourites held in the browser: count dot. */
  protected readonly favourites = inject(FavouritesService);
  private readonly navigation = inject(StoreNavigationService);
  /** Search text shared with the Scopri page. */
  protected readonly search = inject(CatalogSearchService);

  /** §REQ:LYT-HDR-AND-LYT-5WYKV4 Stores the typed text, so the catalogue updates while the customer types. */
  protected onSearch(value: string): void {
    this.search.set(value);
  }

  /** §REQ:LYT-HDR-AND-LYT-5WYKV4 Enter takes the customer to the catalogue with the results of the search. */
  protected onSearchEnter(): void {
    void this.navigation.toCatalog();
  }

  /** Follows a header link through the CAEP navigation instead of a full page load. */
  protected go(event: Event, target: 'catalog' | 'cart' | 'favourites'): void {
    event.preventDefault();
    if (target === 'cart') {
      void this.navigation.toCart();
    } else if (target === 'favourites') {
      void this.navigation.toFavourites();
    } else {
      void this.navigation.toCatalog();
    }
  }
}
