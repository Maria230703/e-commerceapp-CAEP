import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { CaepButtonComponent } from '@caep/ng-ui-kit';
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
}

/**
 * Cart page body: lines with quantity buttons, free-shipping message, server quote and payment button.
 * §REQ:CART-OVRV-4MHMRA §REQ:CART-OVRV-7VMC2M §REQ:CART-OVRV-9VN4JS §REQ:CART-OVRV-5KRDPK
 * §REQ:CART-OVRV-4KMT42 §REQ:CART-OVRV-77VZC9 §REQ:CART-OVRV-6H2TA2 §REQ:CART-OVRV-2XKDDH
 * §REQ:CART-OVRV-5FS6DD §REQ:CART-OVRV-8EA7NN
 */
@Component({
  selector: 'storefront-cart-summary',
  standalone: true,
  imports: [CaepButtonComponent, MoneyDisplayPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length === 0) {
      <p class="empty" data-test="empty">Il carrello è vuoto</p>
    } @else {
      <ul class="lines">
        @for (line of lines(); track line.slug) {
          <li class="line" data-test="line">
            <div class="info">
              <strong class="name">{{ line.name }}</strong>
              <span class="qty-label">Qtà: {{ line.quantity }}</span>
            </div>
            <div class="actions">
              <span class="line-total" data-test="line-total">{{ line.unitCents * line.quantity | moneyDisplay }}</span>
              <div class="qty-stack">
                <caep-button data-test="qty-up" text="+" fillMode="outlined" ariaLabel="Aumenta la quantità"
                  (clicked)="quantityChange.emit({ slug: line.slug, quantity: line.quantity + 1 })" />
                <caep-button data-test="qty-down" text="-" fillMode="outlined" ariaLabel="Diminuisci la quantità"
                  (clicked)="quantityChange.emit({ slug: line.slug, quantity: line.quantity - 1 })" />
              </div>
              <caep-button data-test="save-favourite" fillMode="outlined" [disabled]="line.isFavourite"
                [text]="line.isFavourite ? 'Già nei preferiti' : 'Salva nei preferiti'"
                (clicked)="saveToFavourites.emit(line.slug)" />
              <caep-button data-test="remove" text="Rimuovi" mode="secondary" (clicked)="remove.emit(line.slug)" />
            </div>
          </li>
        }
      </ul>

      @if (quoteError()) {
        <p class="quote-error" data-test="quote-error" role="alert">Impossibile calcolare il totale. Riprova tra poco.</p>
      } @else if (quote(); as q) {
        <section class="totals">
          <p class="free-shipping" data-test="free-shipping">
            @if (q.freeShippingRemainingCents > 0) {
              Ti mancano {{ q.freeShippingRemainingCents | moneyDisplay }} per la spedizione gratuita
            } @else {
              Spedizione gratuita sbloccata
            }
          </p>
          <div class="row"><span>Subtotale</span><strong data-test="subtotal">{{ q.subtotalCents | moneyDisplay }}</strong></div>
          <div class="row"><span>Spedizione</span><strong data-test="shipping">{{ q.shippingCents | moneyDisplay }}</strong></div>
          <div class="row total"><span>Totale</span><strong data-test="total">{{ q.totalCents | moneyDisplay }}</strong></div>
        </section>
        <caep-button class="checkout" data-test="checkout" text="Vai al pagamento" fillMode="outlined" size="large"
          (clicked)="checkout.emit()" />
      }
    }
  `,
  styles: `
    :host { display: block; color: #1f1b16; }
    .empty { font-size: 1.1rem; }
    .lines { list-style: none; margin: 0 0 1.5rem; padding: 0; }
    .line { display: flex; justify-content: space-between; gap: 1rem; padding: 1.25rem; border: 1px solid #e6dfd0; border-radius: 1.25rem; }
    .info { display: flex; flex-direction: column; gap: .35rem; }
    .qty-label { font-size: .85rem; color: #6b6558; }
    .actions { display: flex; flex-direction: column; align-items: flex-end; gap: .6rem; }
    .line-total { font-weight: 700; }
    .qty-stack { display: flex; flex-direction: column; gap: .6rem; }
    .totals { border-top: 1px solid #e6dfd0; padding-top: 1rem; margin-bottom: 1.5rem; }
    .free-shipping { color: #6b4f3a; font-size: .95rem; margin: 0 0 .75rem; }
    .row { display: flex; justify-content: space-between; padding: .35rem 0; }
    .row.total { border-top: 1px solid #e6dfd0; margin-top: .5rem; padding-top: 1rem; font-size: 1.15rem; }
    .quote-error { background: #f6e9e4; border-radius: .75rem; padding: .9rem 1.1rem; font-weight: 600; }
    .checkout { display: block; width: 100%; }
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

  /** Total pieces, for hosts that need it. */
  public readonly pieces = computed(() => this.lines().reduce((sum, l) => sum + l.quantity, 0));
}
