/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 90f61fac-1e1f-aab4-a5ac-0b64014d8311 (state)
// --inject:imports--
import { IBrowseCatalogPayload } from '../../models/payload.interface';
import { BrowseCatalogDelegatesService } from '../../services/browse-catalog.delegates';
import { CatalogActivity } from './catalog.activity';
// --inject:imports--
import { Component, signal, inject, computed } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
import { CartService } from 'src/app/applications/storefront/services/cart.service';
import { FavouritesService } from 'src/app/applications/storefront/services/favourites.service';
import { CatalogSearchService } from 'src/app/applications/storefront/services/catalog-search.service';
import { CatalogFilterService } from 'src/app/applications/storefront/services/catalog-filter.service';
import { Product } from 'src/app/applications/storefront/models/catalog/product.dto';
import { temporaryOrCatalogProducts } from 'src/app/applications/storefront/services/catalog/temporary-catalog';
import { StoreNavigationService } from 'src/app/applications/storefront/services/store-navigation.service';
import { ILookSpot, LookSceneComponent } from '../../components/look-scene/look-scene.component';
import { IProductCardItem, ProductCardComponent } from '../../components/product-card/product-card.component';
import { CATEGORY_FILTERS, CategoryFilter, SORT_OPTIONS, SortKey, loadCatalog, viewProducts } from '../../services/catalog-view';
/**
 * State route params interface
 */
export interface ICatalogRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface ICatalogQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-catalog-browse-catalog-catalog',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
    ProductCardComponent,
    LookSceneComponent,
  ],
  templateUrl: './catalog.state.html',
  styleUrl: './catalog.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: CatalogActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: CatalogActivity,
    },
    // --inject:stateProviders--
  ]
})
export class CatalogComponent extends StateComponent<IBrowseCatalogPayload, ICatalogRouteParams, ICatalogQueryParams, BrowseCatalogDelegatesService, CatalogActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  /** Cart held in the browser: "Aggiungi" and "Aggiunto". */
  protected readonly cart = inject(CartService);
  /** Favourites held in the browser: the hearts. */
  protected readonly favourites = inject(FavouritesService);
  /** Text typed in the header search. */
  private readonly search = inject(CatalogSearchService);

  /** Filter chips shown above the products. */
  protected readonly categoryFilters = CATEGORY_FILTERS;
  /** Options of "Ordina per". */
  protected readonly sortOptions = SORT_OPTIONS;
  /** Chosen filter, "Tutti" at first. */
  private readonly filterState = inject(CatalogFilterService);
  protected readonly category = this.filterState.category;
  /** Chosen sort, "In evidenza" at first. */
  protected readonly sort = this.filterState.sort;
  /** Products read from the Catalog service. */
  protected readonly products = signal<Product[]>([]);
  /** True while the products are being read. */
  protected readonly loading = signal(true);
  /** True when the Catalog service did not answer. */
  protected readonly loadError = signal(false);

  /** §REQ:CTLG-BRWS-CTLG-8EWAEE §REQ:CTLG-BRWS-CTLG-46UA9Y §REQ:CTLG-BRWS-CTLG-956ETM §REQ:CTLG-BRWS-CTLG-8NZVCV Cards shown, searched, filtered and sorted. */
  protected readonly cards = computed<IProductCardItem[]>(() =>
    viewProducts(this.products(), { category: this.category(), sort: this.sort(), search: this.search.query() }).map((p) => ({
      slug: p.slug,
      name: p.name,
      badge: p.badge || undefined,
      description: p.description,
      priceCents: p.priceCents,
      imageUrl: p.imageUrls?.[0] ?? '',
      category: p.category,
    })));

  private readonly storeNavigation = inject(StoreNavigationService);

  /** §REQ:CTLG-BRWS-CTLG-LOOK-SCN-245W3Z The four points of the scene "Angolo soggiorno" and their position on the photo. */
  private static readonly sceneSpots: { slug: string; position: ILookSpot['position'] }[] = [
    { slug: 'cornice-atelier', position: 'frame' },
    { slug: 'vaso-duna', position: 'vase' },
    { slug: 'lampada-lume', position: 'lamp' },
    { slug: 'portavaso-trama', position: 'plant' },
  ];

  /** §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5ZQZ7D Points of the scene, named after the product data. */
  protected readonly lookSpots = computed<ILookSpot[]>(() =>
    CatalogComponent.sceneSpots.flatMap((spot) => {
      const product = this.products().find((p) => p.slug === spot.slug);
      return product ? [{ slug: spot.slug, name: product.name, position: spot.position }] : [];
    }));

  /** §REQ:CTLG-BRWS-CTLG-LOOK-SCN-4K2RWB Opens the product page of the tapped name. */
  protected onOpenProduct(slug: string): void {
    void this.storeNavigation.toProduct(slug);
  }

  /** §REQ:PRSN-CRNC-TMM-010 Opens the page "Crea la tua cornice". */
  protected onCreateFrame(): void {
    void this.storeNavigation.toFrameConfigurator();
  }

  protected override async onInit(routeParams?: ICatalogRouteParams, queryParams?: ICatalogQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    await this.loadProducts();
  }

  /** §REQ:CTLG-BRWS-CTLG-9X3JGH Reads the products; on failure shows the error with a retry. */
  protected async loadProducts(): Promise<void> {
    this.loading.set(true);
    this.loadError.set(false);
    // TEMPORARY-CATALOG: products from a local file until the Catalog backend is usable (see temporary-catalog.ts).
    const result = await loadCatalog(() => temporaryOrCatalogProducts(async () => (await this.delegates.product.getProductsAsync()).products));
    this.products.set(result.items);
    this.loadError.set(result.failed);
    this.loading.set(false);
  }

  /** §REQ:CTLG-BRWS-CTLG-3FB7KA §REQ:CTLG-BRWS-CTLG-5EWA87 First tap adds the product to the cart, a second tap removes it. */
  protected onAddToggle(slug: string): void {
    this.cart.toggle(slug);
  }

  /** §REQ:CTLG-BRWS-CTLG-7TQ9AK Adds or removes the product from the favourites. */
  protected onFavouriteToggle(slug: string): void {
    this.favourites.toggle(slug);
  }

  /** §REQ:CTLG-BRWS-CTLG-46UA9Y Chooses a filter chip. */
  protected onCategory(value: CategoryFilter): void {
    this.filterState.setCategory(value);
  }

  /** §REQ:CTLG-BRWS-CTLG-956ETM Chooses a sort. */
  protected onSort(value: string): void {
    this.filterState.setSort(value as SortKey);
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<ICatalogRouteParams, ICatalogQueryParams>) {
    super.onParamsChange(change);
  }
}
