/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 9145cfb6-b851-7c1a-28ec-da3e0ebec510 (state)
// --inject:imports--
import { IPaymentDetailsPayload } from '../../models/payload.interface';
import { PaymentDetailsDelegatesService } from '../../services/payment-details.delegates';
import { DetailsActivity } from './details.activity';
// --inject:imports--
import { Component, signal, inject, computed, effect, untracked } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
import { CartService } from 'src/app/applications/storefront/services/cart.service';
import { catalogueOrderLines, customFramesCents } from 'src/app/applications/storefront/services/orders/cart-order-lines';
import { StoreNavigationService } from 'src/app/applications/storefront/services/store-navigation.service';
import { MoneyDisplayPipe } from 'src/app/applications/storefront/pipes/money-display.pipe';
import { Product } from 'src/app/applications/storefront/models/catalog/product.dto';
import { Quote } from 'src/app/applications/storefront/models/orders/quote.dto';
import { OrderLineInput } from 'src/app/applications/storefront/models/orders/order-line-input.dto';
import { ShippingAddress } from 'src/app/applications/storefront/models/orders/shipping-address.dto';
import { CardDetails } from 'src/app/applications/storefront/models/orders/card-details.dto';
import { PaymentMethod } from 'src/app/applications/storefront/models/orders/payment-method.enum';
import { OrderStatus } from 'src/app/applications/storefront/models/orders/order-status.enum';
import { OrderOutcomeService } from '../../../../services/order-outcome.service';
import { temporaryOrCatalogProducts } from 'src/app/applications/storefront/services/catalog/temporary-catalog';
import { temporaryOrServicePlaceOrder, temporaryOrServiceQuote } from 'src/app/applications/storefront/services/orders/temporary-orders';
import { CheckoutStepsComponent } from '../../components/checkout-steps/checkout-steps.component';
import {
  EMPTY_FORM, EUROPEAN_PHONE_PREFIXES, PAYMENT_METHODS, IShippingForm, PaymentErrors, PaymentField, PaymentMethodKey,
  fieldMessage, firstInvalidField, hasEnteredData, needsCardFields, placeOrderErrorMessage, summaryLines, validateSubmission,
} from '../../services/payment-logic';
/**
 * State route params interface
 */
export interface IDetailsRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IDetailsQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-checkout-payment-details-details',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
    CheckoutStepsComponent,
    MoneyDisplayPipe,
  ],
  templateUrl: './details.state.html',
  styleUrl: './details.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: DetailsActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: DetailsActivity,
    },
    // --inject:stateProviders--
  ]
})
export class DetailsComponent extends StateComponent<IPaymentDetailsPayload, IDetailsRouteParams, IDetailsQueryParams, PaymentDetailsDelegatesService, DetailsActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  /** Cart held in the browser. */
  protected readonly cart = inject(CartService);
  private readonly storeNavigation = inject(StoreNavigationService);
  private readonly outcome = inject(OrderOutcomeService);

  /** Text fields of "Dati di spedizione", in the order of the prototype ("Numero di telefono" follows the postal code). */
  protected readonly textFields: { field: 'name' | 'surname' | 'address' | 'city' | 'postalCode' | 'email'; label: string; type: string; autocomplete: string; inputmode: string | null; maxlength: number | null }[] = [
    { field: 'name', label: 'Nome', type: 'text', autocomplete: 'name', inputmode: null, maxlength: null },
    { field: 'surname', label: 'Cognome', type: 'text', autocomplete: 'family-name', inputmode: null, maxlength: null },
    { field: 'address', label: 'Indirizzo', type: 'text', autocomplete: 'street-address', inputmode: null, maxlength: null },
    { field: 'city', label: 'Città', type: 'text', autocomplete: 'address-level2', inputmode: null, maxlength: null },
    { field: 'postalCode', label: 'CAP', type: 'text', autocomplete: 'postal-code', inputmode: 'numeric', maxlength: 5 },
    { field: 'email', label: 'Email', type: 'email', autocomplete: 'email', inputmode: null, maxlength: null },
  ];
  /** Phone prefixes of the list. */
  protected readonly prefixes = EUROPEAN_PHONE_PREFIXES;
  /** Payment methods. */
  protected readonly methods = PAYMENT_METHODS;

  /** Shipping data typed so far. */
  protected readonly form = signal<IShippingForm>({ ...EMPTY_FORM });
  /** Messages by field. */
  protected readonly errors = signal<PaymentErrors>({});
  /** Chosen method, none at first. */
  protected readonly method = signal<PaymentMethodKey | ''>('');
  /** Card data (simulation). */
  protected readonly cardNumber = signal('');
  protected readonly cardExpiry = signal('');
  protected readonly cardCode = signal('');
  /** Text typed in the coupon field. */
  protected readonly couponInput = signal('');
  /** Coupon the Orders service accepted, empty when none. */
  protected readonly couponCode = signal('');
  /** Message under the coupon field. */
  protected readonly couponError = signal('');
  /** True while a coupon is being checked. */
  protected readonly couponBusy = signal(false);
  /** Products read from the Catalog service: names of the summary. */
  private readonly products = signal<Product[]>([]);
  /** Amounts from the Orders service. */
  protected readonly quote = signal<Quote | null>(null);
  /** loading until the quote arrives, error when Orders does not answer. */
  protected readonly quoteState = signal<'loading' | 'ready' | 'error'>('loading');
  /** True while the order is being sent. */
  protected readonly submitting = signal(false);
  /** Message under "Conferma ordine" when the order could not be placed. */
  protected readonly requestError = signal('');
  private quoteRequest = 0;

  /** §REQ:CHCK-PYMN-DTLS-5HEQMR True when the card fields are shown. */
  protected readonly showCardFields = computed(() => needsCardFields(this.method()));
  /** §REQ:CHCK-PYMN-DTLS-38MER9 True when going back to the cart would lose entered data. */
  protected readonly entered = computed(() => hasEnteredData(this.form(), this.couponInput(), this.method()));
  /** §REQ:CHCK-PYMN-DTLS-3QTPN4 Summary lines "name × quantity". */
  protected readonly lines = computed(() => summaryLines(this.cart.lines(), this.products()));
  /** Amount of each summary line, as the catalogue prices it. */
  protected readonly lineAmounts = computed(() =>
    this.cart.lines().flatMap((l) => {
      if (l.frame) {
        return [l.frame.unitCents * l.quantity];
      }
      const p = this.products().find((x) => x.slug === l.slug);
      return p ? [p.priceCents * l.quantity] : [];
    }));

  /** §REQ:CHCK-PYMN-DTLS-3QTPN4 Prices the cart again when its lines change. */
  private readonly quoteSync = effect(() => {
    this.cart.lines();
    untracked(() => void this.loadQuote());
  });

  protected override async onInit(routeParams?: IDetailsRouteParams, queryParams?: IDetailsQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    try {
      // TEMPORARY-CATALOG: products from a local file until the Catalog backend is usable (see temporary-catalog.ts).
      this.products.set(await temporaryOrCatalogProducts(async () => (await this.delegates.product.getProductsAsync()).products));
    } catch {
      this.products.set([]);
    }
  }

  private orderLines(): OrderLineInput[] {
    return catalogueOrderLines(this.cart.lines());
  }

  /** §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-6D9TQ9 §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-4XAT2D §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-7YH9SE Asks Orders for the amounts, with the applied coupon. */
  protected async loadQuote(): Promise<void> {
    const request = ++this.quoteRequest;
    if (this.cart.lines().length === 0) {
      return;
    }
    this.quoteState.set('loading');
    try {
      const lines = this.orderLines();
      const coupon = this.couponCode() || undefined;
      // TEMPORARY-ORDERS: quote simulated in the browser until the Orders service answers (see temporary-orders.ts).
      const response = await temporaryOrServiceQuote(lines, coupon, () => this.delegates.order.quoteOrderAsync(lines, coupon), customFramesCents(this.cart.lines()));
      if (request === this.quoteRequest) {
        this.quote.set(response.quote);
        this.quoteState.set('ready');
      }
    } catch {
      if (request === this.quoteRequest) {
        this.quoteState.set('error');
      }
    }
  }

  /** §REQ:CHCK-PYMN-DTLS-38MER9 Back to the cart. */
  protected onBackToCart(): void {
    void this.storeNavigation.toCart();
  }

  /** §REQ:CHCK-PYMN-DTLS-8MEHPS §REQ:CHCK-PYMN-DTLS-5F39H4 §REQ:CHCK-PYMN-DTLS-9RV2CS §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-7JW5NV §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-99XYA7 Applies the typed coupon. */
  protected async onApplyCoupon(event: Event): Promise<void> {
    event.preventDefault();
    const code = this.couponInput().trim();
    this.couponError.set('');
    if (!code) {
      this.couponError.set('Inserisci un coupon');
      return;
    }
    this.couponBusy.set(true);
    try {
      const couponLines = this.orderLines();
      // TEMPORARY-ORDERS: quote simulated in the browser until the Orders service answers (see temporary-orders.ts).
      const response = await temporaryOrServiceQuote(couponLines, code, () => this.delegates.order.quoteOrderAsync(couponLines, code), customFramesCents(this.cart.lines()));
      if (response.quote.couponApplied) {
        this.couponCode.set(code);
        this.quote.set(response.quote);
        this.quoteState.set('ready');
      } else {
        this.couponError.set(response.quote.couponMessage || 'Codice coupon non valido');
      }
    } catch {
      this.couponError.set('Non è stato possibile verificare il coupon. Riprova.');
    } finally {
      this.couponBusy.set(false);
    }
  }

  /** §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-2PZNKD Removes the coupon: the discount row goes, the field is emptied. */
  protected async onRemoveCoupon(): Promise<void> {
    this.couponCode.set('');
    this.couponInput.set('');
    this.couponError.set('');
    await this.loadQuote();
  }

  /** §REQ:CHCK-PYMN-DTLS-8M7U95 §REQ:CHCK-PYMN-DTLS-6Q8USQ §REQ:CHCK-PYMN-DTLS-6Q7RFD §REQ:CHCK-PYMN-DTLS-2UA7HJ Stores a field and shows its message while typing. */
  protected onField(field: keyof IShippingForm, value: string): void {
    const form = { ...this.form(), [field]: value };
    this.form.set(form);
    const next: PaymentErrors = { ...this.errors() };
    const message = fieldMessage(field, form);
    if (message) {
      next[field] = message;
    } else {
      delete next[field];
    }
    this.errors.set(next);
  }

  /** §REQ:CHCK-PYMN-DTLS-5HEQMR Chooses a method; the card fields appear for the card. */
  protected onMethod(value: PaymentMethodKey): void {
    this.method.set(value);
    const next = { ...this.errors() };
    delete next.paymentMethod;
    this.errors.set(next);
  }

  /** §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YG77J §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YPH36 Puts the focus on the first field with a message. */
  private focusField(field: PaymentField): void {
    const id = field === 'paymentMethod' ? 'method-card' : field === 'phonePrefix' ? 'shipping-phonePrefix' : `shipping-${field}`;
    setTimeout(() => document.getElementById(id)?.focus());
  }

  /**
   * §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YG77J §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-8CKZBH §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-3YU6FH §REQ:CHCK-PYMN-DTLS-54ZA23
   * Confirms the order: shows every message, or sends the order once, empties the cart and opens the outcome page.
   */
  protected async onConfirm(event: Event): Promise<void> {
    event.preventDefault();
    if (this.submitting() || this.quoteState() !== 'ready') {
      return;
    }
    this.requestError.set('');
    const errors = validateSubmission(this.form(), this.method());
    this.errors.set(errors);
    const first = firstInvalidField(errors);
    if (first) {
      this.focusField(first);
      return;
    }
    const method = this.method() as PaymentMethodKey;
    if (method === 'paypal') {
      await this.activity?.paypalApproval();
      return;
    }
    const f = this.form();
    const address = new ShippingAddress({
      name: f.name.trim(), surname: f.surname.trim(), address: f.address.trim(), postalCode: f.postalCode.trim(),
      city: f.city.trim(), phonePrefix: f.phonePrefix, phone: f.phone.trim(), email: f.email.trim(),
    });
    const card = method === 'card' ? new CardDetails({ number: this.cardNumber(), expiry: this.cardExpiry(), code: this.cardCode() }) : undefined;
    this.submitting.set(true);
    try {
      const placeLines = this.orderLines();
      const placeMethod = method === 'card' ? PaymentMethod.Card : PaymentMethod.BankTransfer;
      const placeCoupon = this.couponCode() || undefined;
      // TEMPORARY-ORDERS: order "placed" in the browser until the Orders service answers (see temporary-orders.ts).
      const response = await temporaryOrServicePlaceOrder(placeLines, address, placeMethod, placeCoupon, card,
        () => this.delegates.order.placeOrderAsync(placeLines, address, placeMethod, placeCoupon, card), customFramesCents(this.cart.lines()));
      const c = response.confirmation;
      this.outcome.set({
        number: c.number,
        status: c.status === OrderStatus.Confirmed || String(c.status) === 'Confirmed' ? 'Confirmed' : 'AwaitingPayment',
        method,
        totalCents: c.totalCents,
        iban: c.bankTransferIban,
        reference: c.bankTransferReference,
      });
      this.cart.clear();
      await this.storeNavigation.toOrderConfirmation();
    } catch (error) {
      this.requestError.set(placeOrderErrorMessage(error));
    } finally {
      this.submitting.set(false);
    }
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IDetailsRouteParams, IDetailsQueryParams>) {
    super.onParamsChange(change);
  }
}
