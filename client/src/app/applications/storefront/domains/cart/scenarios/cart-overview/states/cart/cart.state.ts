/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: d4bcb709-c01c-8e5a-c618-d0532753b702 (state)
// --inject:imports--
import { ICartOverviewPayload } from '../../models/payload.interface';
import { CartOverviewDelegatesService } from '../../services/cart-overview.delegates';
import { CartActivity } from './cart.activity';
// --inject:imports--
import { Component, signal, inject, computed, effect, untracked } from '@angular/core';
import { CartService, ICartLine } from 'src/app/applications/storefront/services/cart.service';
import { catalogueOrderLines, customFramesCents } from 'src/app/applications/storefront/services/orders/cart-order-lines';
import { frameLineView } from '../../services/cart-frame-view';
import { FavouritesService } from 'src/app/applications/storefront/services/favourites.service';
import { StoreNavigationService } from 'src/app/applications/storefront/services/store-navigation.service';
import { Product } from 'src/app/applications/storefront/models/catalog/product.dto';
import { Quote } from 'src/app/applications/storefront/models/orders/quote.interface';
import { temporaryOrCatalogProducts } from 'src/app/applications/storefront/services/catalog/temporary-catalog';
import { temporaryOrServiceQuote } from 'src/app/applications/storefront/services/orders/temporary-orders';
import { CartSummaryComponent, ICartLineView } from '../../components/cart-summary/cart-summary.component';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
/**
 * State route params interface
 */
export interface ICartRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface ICartQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-cart-cart-overview-cart',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
    CartSummaryComponent,
  ],
  templateUrl: './cart.state.html',
  styleUrl: './cart.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: CartActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: CartActivity,
    },
    // --inject:stateProviders--
  ]
})
export class CartComponent extends StateComponent<ICartOverviewPayload, ICartRouteParams, ICartQueryParams, CartOverviewDelegatesService, CartActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  /** Cart held in the browser. */
  protected readonly cart = inject(CartService);
  /** Favourites held in the browser. */
  protected readonly favourites = inject(FavouritesService);
  private readonly storeNavigation = inject(StoreNavigationService);
  private readonly products = signal<Product[]>([]);
  private quoteRequest = 0;

  /** Amounts from the Orders service, null until it answered or while the cart is empty. */
  protected readonly quote = signal<Quote | null>(null);
  /** True when the Orders service did not answer. */
  protected readonly quoteError = signal(false);

  /** §REQ:CART-OVRV-7VMC2M Cart lines joined with the catalogue data. */
  protected readonly lineViews = computed<ICartLineView[]>(() =>
    this.cart.lines().map((line) => {
      // §REQ:CRRL-CRNC-PRSN-BCS-010 A custom frame line carries its own name, choices and price.
      if (line.frame) {
        return frameLineView(line);
      }
      const product = this.products().find((p) => p.slug === line.slug);
      return {
        slug: line.slug,
        name: product?.name ?? line.slug,
        imageUrl: product?.imageUrls?.[0] ?? '',
        unitCents: product?.priceCents ?? 0,
        quantity: line.quantity,
        isFavourite: this.favourites.has(line.slug),
      };
    }));

  /** §REQ:CART-OVRV-4KMT42 Prices the cart again whenever its lines change. */
  private readonly quoteSync = effect(() => {
    const lines = this.cart.lines();
    untracked(() => void this.refreshQuote(lines));
  });
  protected override async onInit(routeParams?: ICartRouteParams, queryParams?: ICartQueryParams) {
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

  /** §REQ:CART-OVRV-4KMT42 §REQ:CART-OVRV-2XKDDH Asks the Orders service for shipping and total; shows an error when it does not answer. */
  private async refreshQuote(lines: readonly ICartLine[]): Promise<void> {
    const request = ++this.quoteRequest;
    if (lines.length === 0) {
      this.quote.set(null);
      this.quoteError.set(false);
      return;
    }
    try {
      const inputs = catalogueOrderLines(lines);
      // TEMPORARY-ORDERS: quote simulated in the browser until the Orders service answers (see temporary-orders.ts).
      const response = await temporaryOrServiceQuote(inputs, undefined, () => this.delegates.order.quoteOrderAsync(inputs), customFramesCents(lines));
      if (request === this.quoteRequest) {
        this.quote.set(response.quote);
        this.quoteError.set(false);
      }
    } catch {
      if (request === this.quoteRequest) {
        this.quote.set(null);
        this.quoteError.set(true);
      }
    }
  }

  /** §REQ:CART-OVRV-7VMC2M §REQ:CART-OVRV-9VN4JS Applies the wished quantity of a line. */
  protected onQuantityChange(change: { slug: string; quantity: number }): void {
    this.cart.setQuantity(change.slug, change.quantity);
  }

  /** §REQ:CART-OVRV-5FS6DD Moves a line to the favourites. */
  protected onSaveToFavourites(slug: string): void {
    this.cart.moveToFavourites(slug);
  }

  /** §REQ:CART-OVRV-63W3MV Undoes the last move to the favourites. */
  protected onUndo(): void {
    this.cart.undoMove();
  }

  /** §REQ:CART-OVRV-6H2TA2 Goes to shipping data and payment. */
  protected onCheckout(): void {
    void this.storeNavigation.toPayment();
  }

  /** §REQ:CART-OVRV-65FQ5E Goes back to the catalogue. */
  protected onBackToCatalog(): void {
    void this.storeNavigation.toCatalog();
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<ICartRouteParams, ICartQueryParams>) {
    super.onParamsChange(change);
  }
}
