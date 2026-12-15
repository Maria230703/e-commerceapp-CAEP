/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 61f982d3-fe6b-169e-a29e-11deb55bdf0e (state)
// --inject:imports--
import { IFavouritesOverviewPayload } from '../../models/payload.interface';
import { FavouritesOverviewDelegatesService } from '../../services/favourites-overview.delegates';
import { FavouritesActivity } from './favourites.activity';
// --inject:imports--
import { Component, signal, inject, computed } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
import { CartService } from 'src/app/applications/storefront/services/cart.service';
import { FavouritesService } from 'src/app/applications/storefront/services/favourites.service';
import { StoreNavigationService } from 'src/app/applications/storefront/services/store-navigation.service';
import { Product } from 'src/app/applications/storefront/models/catalog/product.dto';
import { temporaryOrCatalogProducts } from 'src/app/applications/storefront/services/catalog/temporary-catalog';
import { loadCatalog } from 'src/app/applications/storefront/domains/catalog/scenarios/browse-catalog/services/catalog-view';
import { FavouriteRowComponent } from '../../components/favourite-row/favourite-row.component';
import { EMPTY_MESSAGE, favouriteRows, missingFromCart, pageView } from '../../services/favourites-view';
/**
 * State route params interface
 */
export interface IFavouritesRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IFavouritesQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-favourites-favourites-overview-favourites',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
    FavouriteRowComponent,
  ],
  templateUrl: './favourites.state.html',
  styleUrl: './favourites.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: FavouritesActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: FavouritesActivity,
    },
    // --inject:stateProviders--
  ]
})
export class FavouritesComponent extends StateComponent<IFavouritesOverviewPayload, IFavouritesRouteParams, IFavouritesQueryParams, FavouritesOverviewDelegatesService, FavouritesActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  /** Cart held in the browser: "Aggiungi" and "Aggiunto". */
  protected readonly cart = inject(CartService);
  /** Favourites held in the browser. */
  protected readonly favourites = inject(FavouritesService);
  private readonly storeNavigation = inject(StoreNavigationService);
  /** Products read from the Catalog service. */
  private readonly products = signal<Product[]>([]);
  /** True while the products are being read. */
  protected readonly loading = signal(true);
  /** True when the Catalog service did not answer. */
  protected readonly loadError = signal(false);

  /** §REQ:FVRT-OVRV-3F4AEB §REQ:FVRT-OVRV-2XP7YN Rows shown: the favourites that still exist in the catalogue. */
  protected readonly rows = computed(() => favouriteRows(this.favourites.slugs(), this.products()));
  /** §REQ:FVRT-OVRV-7WXJ7G §REQ:FVRT-OVRV-5XWQYM What the page body shows. */
  protected readonly view = computed(() => pageView({ loading: this.loading(), failed: this.loadError(), rowCount: this.rows().length }));
  /** §REQ:FVRT-OVRV-7WXJ7G Invitation shown when there are no favourites. */
  protected readonly emptyMessage = EMPTY_MESSAGE;
  /** §REQ:FVRT-OVRV-27WDEA §REQ:FVRT-OVRV-2KD263 Listed favourites not in the cart yet. */
  protected readonly missing = computed(() => missingFromCart(this.rows(), (slug) => this.cart.has(slug)));

  protected override async onInit(routeParams?: IFavouritesRouteParams, queryParams?: IFavouritesQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    await this.loadProducts();
  }

  /** §REQ:FVRT-OVRV-5XWQYM Reads the products; on failure shows the error with a retry. */
  protected async loadProducts(): Promise<void> {
    this.loading.set(true);
    this.loadError.set(false);
    // TEMPORARY-CATALOG: products from a local file until the Catalog backend is usable (see temporary-catalog.ts).
    const result = await loadCatalog(() => temporaryOrCatalogProducts(async () => (await this.delegates.product.getProductsAsync()).products));
    this.products.set(result.items);
    this.loadError.set(result.failed);
    this.loading.set(false);
  }

  /** §REQ:FVRT-OVRV-3VVU3B Back to the catalogue, which keeps the chosen filter. */
  protected onBackToCatalog(): void {
    void this.storeNavigation.toCatalog();
  }

  /** §REQ:FVRT-OVRV-2D6AW4 First tap adds the product to the cart, a second tap removes it; the favourite stays. */
  protected onAddToggle(slug: string): void {
    this.cart.toggle(slug);
  }

  /** §REQ:FVRT-OVRV-27WDEA Adds every listed favourite that is not in the cart. */
  protected onAddAll(): void {
    this.cart.addMissing(this.missing());
  }

  /** §REQ:FVRT-OVRV-37KPMZ Removes the product from the favourites at once, without confirmation. */
  protected onRemove(slug: string): void {
    this.favourites.remove(slug);
  }

  /** §REQ:FVRT-OVRV-8HFCGK Opens the product page. */
  protected onOpen(slug: string): void {
    void this.storeNavigation.toProduct(slug);
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IFavouritesRouteParams, IFavouritesQueryParams>) {
    super.onParamsChange(change);
  }
}
