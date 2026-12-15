import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MoneyDisplayPipe } from 'src/app/applications/storefront/pipes/money-display.pipe';
import { ProductCategory } from 'src/app/applications/storefront/models/catalog/product-category.enum';

/** What a Scopri card shows of a product. */
export interface IProductCardItem {
  slug: string;
  name: string;
  badge?: string;
  description: string;
  priceCents: number;
  /** First photo of the product. */
  imageUrl: string;
  category: ProductCategory;
}

/**
 * Product card of the Scopri page: image, badge, name, description, price, "Aggiungi"/"Aggiunto" and the favourites heart.
 * Plain elements on purpose: the page must match mockup/landingpage2.png (borders, radii, cream palette).
 * §REQ:CTLG-BRWS-CTLG-7QYPVD §REQ:CTLG-BRWS-CTLG-3FB7KA §REQ:CTLG-BRWS-CTLG-5EWA87 §REQ:CTLG-BRWS-CTLG-7TQ9AK
 */
@Component({
  selector: 'storefront-product-card',
  standalone: true,
  imports: [MoneyDisplayPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="product-card" [attr.data-category]="product().category">
      <div class="product-image" [class.contain]="fitsInside()">
        <img data-test="image" [src]="product().imageUrl" [alt]="product().name" loading="lazy" (click)="openProduct.emit(product().slug)" />
      </div>
      <div class="product-body">
        @if (product().badge) {
          <div class="product-top"><span class="badge" data-test="badge">{{ product().badge }}</span></div>
        }
        <h3 data-test="name"><button type="button" class="name-link" data-test="open" (click)="openProduct.emit(product().slug)">{{ product().name }}</button></h3>
        <p data-test="description">{{ product().description }}</p>
      </div>
      <div class="product-footer">
        <p class="price" data-test="price">{{ product().priceCents | moneyDisplay }}</p>
        <div class="product-footer-actions">
          <button type="button" class="add-button" [class.is-added]="isAdded()" data-test="add"
            [attr.aria-label]="(isAdded() ? 'Aggiunto: ' : 'Aggiungi: ') + product().name" (click)="addToggle.emit(product().slug)">
            @if (isAdded()) {
              <svg class="add-button-check" aria-hidden="true" viewBox="0 0 16 16" focusable="false"><path d="m3 8 3.2 3.2L13 4.5" /></svg>
              <span>Aggiunto</span>
            } @else {
              <span>Aggiungi</span>
            }
          </button>
          <button type="button" class="favourite-button" [class.is-favourite]="isFavourite()" data-test="favourite"
            [attr.aria-pressed]="isFavourite()" [attr.aria-label]="'Preferiti: ' + product().name" (click)="favouriteToggle.emit(product().slug)">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg>
          </button>
        </div>
      </div>
    </article>
  `,
  styles: `
    :host { display: block; }
    .product-card { height: 100%; display: flex; flex-direction: column; border: 1px solid var(--border); border-radius: 18px; overflow: hidden; background: var(--panel); }
    .product-image { height: 140px; overflow: hidden; background: var(--panel-alt); }
    .product-image img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 58%; }
    .product-image.contain img { object-fit: contain; }
    .product-body { padding: 16px 16px 18px; }
    .product-top { display: flex; justify-content: space-between; gap: 12px; align-items: center; margin-bottom: 10px; }
    .badge { background: var(--panel-alt); color: var(--text); border-radius: 999px; padding: 4px 8px; font-size: .72rem; font-weight: 700; }
    h3 { margin: 0 0 8px; font-size: 1.1rem; }
    .name-link { display: inline; min-height: 24px; padding: 0; border: 0; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
    .name-link:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
    .product-image img { cursor: pointer; }
    p { margin: 0 0 16px; color: var(--muted); line-height: 1.5; min-height: 72px; }
    .product-footer { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 0 12px 18px; margin-top: auto; }
    .price { flex: 1 0 max-content; min-width: 0; margin: 0 auto 0 0; min-height: 0; color: var(--text); font-weight: 700; font-size: 1.15rem; white-space: nowrap; }
    .product-footer-actions { display: flex; align-items: center; gap: 6px; margin-left: auto; }
    .favourite-button { display: inline-grid; flex: 0 0 44px; place-items: center; width: 44px; min-width: 44px; height: 44px; padding: 10px; border: 0; background: transparent; color: var(--text); cursor: pointer; }
    .favourite-button svg { display: block; width: 28px; height: 28px; fill: transparent; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    .favourite-button.is-favourite { color: #000; }
    .favourite-button.is-favourite svg { fill: #000; stroke: #000; }
    .add-button { display: inline-flex; align-items: center; justify-content: center; gap: 4px; flex: 0 0 112px; width: 112px; min-width: 112px; min-height: 44px; padding: 8px 10px; border: 1.5px solid var(--button-border); border-radius: 12px; background: transparent; color: var(--button-text); font-weight: 700; font-size: .9rem; white-space: nowrap; cursor: pointer; transition: background-color .15s ease; }
    .add-button:hover { background: var(--cream-hover); color: var(--ink); }
    .add-button.is-added { background: var(--cream); border-color: var(--cream-border); color: var(--ink); }
    .add-button.is-added:hover { background: var(--cream-hover); }
    .add-button-check { display: block; flex: 0 0 16px; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  `,
})
export class ProductCardComponent {
  /** Product to show. */
  public readonly product = input.required<IProductCardItem>();
  /** True when the product is in the cart: the button reads "Aggiunto". */
  public readonly isAdded = input(false);
  /** True when the product is among the favourites: the heart is active. */
  public readonly isFavourite = input(false);

  /** Emits the slug when the add button is tapped; the host adds the product or, when already in the cart, removes it. */
  public readonly addToggle = output<string>();
  /** §REQ:CTLG-PRDC-DTL-9S33AH Emits the slug when the name or the image is tapped; the host opens the product page. */
  public readonly openProduct = output<string>();
  /** Emits the slug when the heart is tapped. */
  public readonly favouriteToggle = output<string>();

  /** The lamp, mirror and vase photos are tall objects that the prototype shows whole instead of cropped. */
  protected fitsInside(): boolean {
    return ['lampada-lume', 'specchio-orbita', 'vaso-duna'].includes(this.product().slug);
  }
}
