import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { MoneyDisplayPipe } from 'src/app/applications/storefront/pipes/money-display.pipe';
import { Quote } from 'src/app/applications/storefront/models/orders/quote.interface';

/** A cart line as the page shows it: the stored slug and quantity joined with the catalogue data. */
export interface ICartLineView {
  slug: string;
  name: string;
  imageUrl: string;
  /** Unit price in euro cents, from the Catalog. */
  unitCents: number;
  quantity: number;
  /** Whether the product is already among the favourites. */
  isFavourite: boolean;
  /** §REQ:CRRL-CRNC-PRSN-BCS-010 True for a custom frame: it has no "Salva nei preferiti" (§REQ:PRFR-E-CRRL-4JQ6CN). */
  isCustom?: boolean;
  /** Extra lines under the name: the choices of a custom frame and its print. */
  details?: string[];
}

/**
 * Cart page body: lines with quantity buttons, free-shipping message, server quote and payment button.
 * Plain buttons on purpose: the page must match mockup/yourkart.png pixel for pixel (borders, radii, cream palette).
 * §REQ:CART-OVRV-4MHMRA §REQ:CART-OVRV-7VMC2M §REQ:CART-OVRV-9VN4JS §REQ:CART-OVRV-5KRDPK
 * §REQ:CART-OVRV-4KMT42 §REQ:CART-OVRV-77VZC9 §REQ:CART-OVRV-6H2TA2 §REQ:CART-OVRV-2XKDDH
 * §REQ:CART-OVRV-5FS6DD §REQ:CART-OVRV-8EA7NN
 */
@Component({
  selector: 'storefront-cart-summary',
  standalone: true,
  imports: [MoneyDisplayPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length === 0) {
      <p class="empty-cart" data-test="empty">Il carrello è vuoto</p>
    } @else {
      <div class="cart-items">
        @for (line of lines(); track line.slug) {
          <article class="cart-item" data-test="line">
            <!-- §REQ:CART-OVRV-5GDXUH §REQ:CART-OVRV-6R5RKH §REQ:CART-OVRV-5WGTZG Main picture of the article, or a neutral cream square. -->
            @if (line.imageUrl && !broken().has(line.slug)) {
              <img class="cart-item-thumb" data-test="thumb" [src]="line.imageUrl" [alt]="line.name" (error)="markBroken(line.slug)" />
            } @else {
              <span class="cart-item-thumb is-empty" data-test="thumb" aria-hidden="true"></span>
            }
            <div class="cart-item-name">
              <strong>{{ line.name }}</strong>
              @for (detail of line.details ?? []; track $index) {
                <span data-test="line-detail">{{ detail }}</span>
              }
              <span>Qtà: {{ line.quantity }}</span>
            </div>
            <div class="cart-item-price">
              <strong data-test="line-total">{{ line.unitCents * line.quantity | moneyDisplay }}</strong>
              <button type="button" class="cart-quantity-button" data-test="qty-up" aria-label="Aumenta la quantità"
                (click)="quantityChange.emit({ slug: line.slug, quantity: line.quantity + 1 })">+</button>
              <button type="button" class="cart-quantity-button" data-test="qty-down" aria-label="Diminuisci la quantità"
                (click)="quantityChange.emit({ slug: line.slug, quantity: line.quantity - 1 })">-</button>
              @if (!line.isCustom) {
                <button type="button" class="cart-save-button" data-test="save-favourite" [disabled]="line.isFavourite"
                  (click)="saveToFavourites.emit(line.slug)">{{ line.isFavourite ? 'Già nei preferiti' : 'Salva nei preferiti' }}</button>
              }
              <button type="button" class="cart-remove-button" data-test="remove" (click)="remove.emit(line.slug)">Rimuovi</button>
            </div>
          </article>
        }
      </div>

      @if (quoteError()) {
        <p class="quote-error" data-test="quote-error" role="alert">Impossibile calcolare il totale. Riprova tra poco.</p>
      } @else if (quote(); as q) {
        <div class="totals">
          <p class="free-shipping-bar" [class.is-unlocked]="q.freeShippingRemainingCents === 0" data-test="free-shipping" role="status">
            @if (q.freeShippingRemainingCents > 0) {
              Ti mancano {{ q.freeShippingRemainingCents | moneyDisplay }} per la spedizione gratuita
            } @else {
              Spedizione gratuita sbloccata
            }
          </p>
          <div class="row"><span>Subtotale</span><strong data-test="subtotal">{{ q.subtotalCents | moneyDisplay }}</strong></div>
          <div class="row"><span>Spedizione</span><strong data-test="shipping">{{ q.shippingCents | moneyDisplay }}</strong></div>
          <div class="row total-row"><span>Totale</span><strong data-test="total">{{ q.totalCents | moneyDisplay }}</strong></div>
        </div>
        <button type="button" class="checkout-button" data-test="checkout" (click)="checkout.emit()">Vai al pagamento</button>
      }
    }
  `,
  styles: `
    :host { display: block; }
    .empty-cart { margin: 0; color: var(--muted); border: 1px dashed var(--border); border-radius: 12px; padding: 14px; text-align: center; }
    .cart-items { display: flex; flex-direction: column; gap: 12px; min-height: 120px; }
    .cart-item { display: grid; grid-template-columns: 72px minmax(0, 1fr) auto; gap: 10px; padding: 12px 10px; border: 1px solid var(--border); border-radius: 12px; background: var(--panel); }
    .cart-item-thumb { display: block; width: 72px; height: 72px; border-radius: 8px; object-fit: cover; }
    .cart-item-thumb.is-empty { background: var(--cream, #EFE6D2); }
    .cart-item-name { min-width: 0; overflow-wrap: anywhere; display: flex; flex-direction: column; gap: 6px; }
    .cart-item-name strong { font-size: .96rem; }
    .cart-item-name span { color: var(--muted); font-size: .8rem; }
    .cart-item-price { display: flex; flex-direction: column; align-items: flex-end; justify-content: center; gap: 6px; }
    .cart-quantity-button, .cart-save-button { min-width: 44px; min-height: 44px; padding: 4px 10px; border: 1.5px solid var(--button-border); border-radius: 6px; background: transparent; color: var(--button-text); font-weight: 700; cursor: pointer; }
    .cart-save-button:hover:not(:disabled) { background: var(--cream-hover); color: var(--ink); }
    .cart-save-button:disabled { border-style: dashed; color: var(--muted); cursor: default; }
    .cart-remove-button { min-width: 44px; min-height: 44px; padding: 4px 8px; border: 1px solid var(--border); border-radius: 6px; background: var(--panel-alt); color: var(--text); cursor: pointer; }
    // §REQ:CART-OVRV-4MC5XY On a narrow screen the picture stays beside the name; the buttons wrap under it inside the card.
    @media (max-width: 600px) {
      .cart-item { grid-template-columns: 56px minmax(0, 1fr); }
      .cart-item-thumb { width: 56px; height: 56px; }
      .cart-item-price { grid-column: 1 / -1; flex-direction: row; flex-wrap: wrap; justify-content: flex-end; align-items: center; }
    }
    .quote-error { margin: 20px 0 0; padding: 14px; border-radius: 12px; background: #f6e9e4; font-weight: 700; }
    .totals { margin-top: 20px; border-top: 1px solid var(--border); padding-top: 14px; }
    .free-shipping-bar { margin: 0 0 8px; font-size: .9rem; color: var(--free-shipping, #6b5b4b); }
    .free-shipping-bar.is-unlocked { color: var(--ink); font-weight: 700; }
    .row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .total-row { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border); font-size: 1.1rem; }
    .checkout-button { display: inline-flex; align-items: center; justify-content: center; width: 100%; margin-top: 12px; min-height: 44px; padding: 12px 16px; border: 1.5px solid var(--button-border); border-radius: 12px; background: transparent; color: var(--button-text); font-weight: 700; cursor: pointer; transition: background-color .15s ease, transform .15s ease; }
    .checkout-button:hover { background: var(--cream-hover); color: var(--ink); transform: translateY(-1px); }
  `,
})
export class CartSummaryComponent {
  /** Lines to show; an empty list shows the empty-cart message. */
  public readonly lines = input.required<ICartLineView[]>();
  /** Amounts computed by the Orders service; null while it has not answered. */
  public readonly quote = input<Quote | null>(null);
  /** True when the Orders service did not answer. */
  public readonly quoteError = input(false);

  /** Emits the wished quantity of a line (0 removes it). */
  public readonly quantityChange = output<{ slug: string; quantity: number }>();
  /** Emits the slug of the line to take out of the cart. */
  public readonly remove = output<string>();
  /** Emits the slug of the line to move to the favourites. */
  public readonly saveToFavourites = output<string>();
  /** Emits when the customer taps "Vai al pagamento". */
  public readonly checkout = output<void>();

  /** §REQ:CART-OVRV-5WGTZG Slugs of the lines whose picture failed to load: they show the neutral square. */
  protected readonly broken = signal<ReadonlySet<string>>(new Set());

  /** §REQ:CART-OVRV-5WGTZG Remembers a picture that did not load. */
  protected markBroken(slug: string): void {
    this.broken.update((set) => new Set(set).add(slug));
  }

  /** Total pieces, for hosts that need it. */
  public readonly pieces = computed(() => this.lines().reduce((sum, l) => sum + l.quantity, 0));
}
