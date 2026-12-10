import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/**
 * Purchase steps "Carrello → Dati e pagamento → Conferma": the current one is bold and marked for screen readers;
 * "Carrello" is a link only while going back loses nothing.
 * §REQ:CHCK-PYMN-DTLS-9JRMPB §REQ:CHCK-PYMN-DTLS-38MER9
 */
@Component({
  selector: 'storefront-checkout-steps',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="steps" aria-label="Passi dell'acquisto">
      <ol class="steps-list">
        <li class="step" [class.is-current]="current() === 'cart'">
          @if (current() === 'cart') {
            <span class="step-label" aria-current="step">Carrello</span>
          } @else if (canGoBack() && current() === 'payment') {
            <a class="step-label" href="/storefront/cart/cart-overview/cart" (click)="onCart($event)">Carrello</a>
          } @else {
            <span class="step-label">Carrello</span>
          }
          <span class="step-separator" aria-hidden="true">→</span>
        </li>
        <li class="step" [class.is-current]="current() === 'payment'">
          <span class="step-label" [attr.aria-current]="current() === 'payment' ? 'step' : null">Dati e pagamento</span>
          <span class="step-separator" aria-hidden="true">→</span>
        </li>
        <li class="step" [class.is-current]="current() === 'confirmation'">
          <span class="step-label" [attr.aria-current]="current() === 'confirmation' ? 'step' : null">Conferma</span>
        </li>
      </ol>
    </nav>
  `,
  styles: `
    :host { display: block; }
    .steps-list { display: flex; flex-wrap: wrap; align-items: center; gap: 0 12px; margin: 0; padding: 0; list-style: none; }
    .step { display: inline-flex; align-items: center; gap: 12px; color: var(--muted); }
    .step.is-current { color: var(--text); font-weight: 700; }
    .step-label { display: inline-flex; align-items: center; min-height: 44px; color: inherit; font-size: 1.1rem; }
    a.step-label { color: var(--text); text-decoration: underline; }
    .step-separator { color: var(--muted); font-size: 1.1rem; }
  `,
})
export class CheckoutStepsComponent {
  /** Step the customer is on. */
  public readonly current = input.required<'cart' | 'payment' | 'confirmation'>();
  /** True while going back to the cart loses nothing. */
  public readonly canGoBack = input(true);
  /** Emits when the "Carrello" link is tapped. */
  public readonly goToCart = output<void>();

  /** Keeps the page: the host opens the cart through the navigation. */
  protected onCart(event: Event): void {
    event.preventDefault();
    this.goToCart.emit();
  }
}
