import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MoneyDisplayPipe } from 'src/app/applications/storefront/pipes/money-display.pipe';
import { IFavouriteRowData } from '../../services/favourites-view';

/** What a row of the Preferiti page shows of a product. */
export type IFavouriteRow = IFavouriteRowData;

/**
 * Row card of the Preferiti page: image, name, price, black heart and "Aggiungi"/"Aggiunto".
 * Plain elements on purpose: the page must match mockup/Favouritesoverview.png.
 * §REQ:FVRT-OVRV-3F4AEB §REQ:FVRT-OVRV-2D6AW4 §REQ:FVRT-OVRV-37KPMZ §REQ:FVRT-OVRV-8HFCGK §REQ:FVRT-OVRV-73GJ8E §REQ:FVRT-OVRV-977XFQ
 */
@Component({
  selector: 'storefront-favourite-row',
  standalone: true,
  imports: [MoneyDisplayPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="row-card">
      <button type="button" class="open" data-test="open" [attr.aria-label]="'Apri la scheda di ' + row().name" (click)="open.emit(row().slug)">
        <img class="thumb" data-test="image" [src]="row().imageUrl" alt="" />
        <span class="info">
          <span class="name" data-test="name">{{ row().name }}</span>
          <span class="price" data-test="price">{{ row().priceCents | moneyDisplay }}</span>
        </span>
      </button>
    </div>
    <button type="button" class="heart" data-test="heart" aria-pressed="true" [attr.aria-label]="'Rimuovi ' + row().name + ' dai preferiti'" (click)="remove.emit(row().slug)">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg>
    </button>
    <button type="button" class="add-button" [class.is-added]="isAdded()" data-test="add"
      [attr.aria-label]="isAdded() ? 'Rimuovi ' + row().name + ' dal carrello' : 'Aggiungi ' + row().name + ' al carrello'" (click)="addToggle.emit(row().slug)">
      @if (isAdded()) {
        <svg class="check" aria-hidden="true" viewBox="0 0 16 16" focusable="false"><path d="m3 8 3.2 3.2L13 4.5" /></svg>
        <span>Aggiunto</span>
      } @else {
        <span>Aggiungi</span>
      }
    </button>
  `,
  styles: `
    :host { display: flex; align-items: center; gap: 12px; }
    .row-card { flex: 1 1 auto; min-width: 0; border: 1px solid var(--border); border-radius: 18px; background: var(--panel); }
    .open { display: flex; align-items: center; gap: 16px; width: 100%; min-height: 44px; padding: 12px 16px; border: 0; border-radius: 18px; background: transparent; color: var(--text); text-align: left; cursor: pointer; }
    .thumb { display: block; flex: 0 0 66px; width: 66px; height: 66px; border-radius: 12px; object-fit: cover; background: var(--panel-alt); }
    .info { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
    .name { font-weight: 700; font-size: 1.1rem; }
    .price { font-weight: 700; font-size: 1.05rem; }
    .heart { display: inline-grid; flex: 0 0 44px; place-items: center; width: 44px; min-width: 44px; height: 44px; margin: 0 6px 0 12px; padding: 0; border: 0; background: transparent; cursor: pointer; }
    .heart svg { display: block; width: 30px; height: 30px; fill: #000; stroke: #000; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    :host-context(html[data-theme='dark']) .heart svg { fill: #ECEAE3; stroke: #ECEAE3; }
    .add-button { display: inline-flex; align-items: center; justify-content: center; gap: 4px; flex: 0 0 112px; width: 112px; min-width: 112px; min-height: 44px; padding: 8px 10px; border: 1.5px solid var(--button-border); border-radius: 12px; background: transparent; color: var(--button-text); font-weight: 700; font-size: .9rem; white-space: nowrap; cursor: pointer; transition: background-color .15s ease; }
    .add-button:hover { background: var(--cream-hover); color: var(--ink); }
    .add-button.is-added { background: var(--cream); border-color: var(--cream-border); color: var(--ink); }
    .add-button.is-added:hover { background: var(--cream-hover); }
    .check { display: block; flex: 0 0 16px; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    @media (max-width: 560px) { :host { flex-wrap: wrap; } .row-card { flex-basis: 100%; } .heart { margin-left: auto; } }
  `,
})
export class FavouriteRowComponent {
  /** Favourite to show. */
  public readonly row = input.required<IFavouriteRow>();
  /** True when the product is in the cart: the button reads "Aggiunto". */
  public readonly isAdded = input(false);

  /** Emits the slug when the add button is tapped; the host adds the product or, when already in the cart, removes it. */
  public readonly addToggle = output<string>();
  /** Emits the slug when the heart is tapped: the product leaves the favourites. */
  public readonly remove = output<string>();
  /** Emits the slug when the image or name is tapped: the product page opens. */
  public readonly open = output<string>();
}
