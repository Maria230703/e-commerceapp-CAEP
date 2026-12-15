/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 6a7e2a8e-1588-056c-8ca7-4a2943913f8c (state)
// --inject:imports--
import { IProductDetailPayload } from '../../models/payload.interface';
import { ProductDetailDelegatesService } from '../../services/product-detail.delegates';
import { ProductActivity } from './product.activity';
// --inject:imports--
import { Component, signal, inject, computed } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
import { CartService } from 'src/app/applications/storefront/services/cart.service';
import { FavouritesService } from 'src/app/applications/storefront/services/favourites.service';
import { StoreNavigationService } from 'src/app/applications/storefront/services/store-navigation.service';
import { Product } from 'src/app/applications/storefront/models/catalog/product.dto';
import { temporaryOrCatalogProduct } from 'src/app/applications/storefront/services/catalog/temporary-catalog';
import { MoneyDisplayPipe } from 'src/app/applications/storefront/pipes/money-display.pipe';
import { ProductGalleryComponent } from '../../components/product-gallery/product-gallery.component';
import { productInfoRows, productLoadFailure } from '../../services/product-detail-logic';
/**
 * State route params interface
 */
export interface IProductRouteParams {
  // --inject:routeParams--
  /**
   * Slug of the product shown, e.g. lampada-lume
   */
  slug: string;
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface IProductQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-catalog-product-detail-product',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
    ProductGalleryComponent,
    MoneyDisplayPipe,
  ],
  templateUrl: './product.state.html',
  styleUrl: './product.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: ProductActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: ProductActivity,
    },
    // --inject:stateProviders--
  ]
})
export class ProductComponent extends StateComponent<IProductDetailPayload, IProductRouteParams, IProductQueryParams, ProductDetailDelegatesService, ProductActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  /** Cart held in the browser: "Aggiungi" and "Aggiunto". */
  protected readonly cart = inject(CartService);
  /** Favourites held in the browser: the heart. */
  protected readonly favourites = inject(FavouritesService);
  private readonly storeNavigation = inject(StoreNavigationService);

  /** Product read from the Catalog by its slug. */
  protected readonly product = signal<Product | undefined>(undefined);
  /** True while the product is being read. */
  protected readonly loading = signal(true);
  /** What went wrong, when the product could not be shown. */
  protected readonly failure = signal<'not-found' | 'error' | undefined>(undefined);
  private slug = '';

  /** §REQ:CTLG-PRDC-DTL-69R8ZY §REQ:CTLG-PRDC-DTL-9GYCWP Rows of the product information. */
  protected readonly infoRows = computed(() => {
    const p = this.product();
    return p ? productInfoRows(p) : [];
  });

  /** §REQ:CTLG-PRDC-DTL-5NH7E7 §REQ:CTLG-PRDC-DTL-6MNHRZ §REQ:CTLG-PRDC-DTL-4GKM3W Back to Scopri; its filter is kept by the filter service. */
  protected onBack(): void {
    void this.storeNavigation.toCatalog();
  }

  /** §REQ:CTLG-PRDC-DTL-34MZ43 First tap adds the product to the cart, a second tap removes it. */
  protected onAddToggle(): void {
    this.cart.toggle(this.slug);
  }

  /** §REQ:CTLG-PRDC-DTL-2ZGCPP Adds or removes the product from the favourites. */
  protected onFavouriteToggle(): void {
    this.favourites.toggle(this.slug);
  }

  /** §REQ:CTLG-PRDC-DTL-37BJAX The link under the price does nothing in this release. */
  protected onFreeReturns(event: Event): void {
    event.preventDefault();
  }

  /** §REQ:CTLG-PRDC-DTL-9S33AH §REQ:CTLG-PRDC-DTL-4GKM3W Reads the product by its slug. */
  protected async loadProduct(): Promise<void> {
    this.loading.set(true);
    this.failure.set(undefined);
    try {
      // TEMPORARY-CATALOG: product from a local file until the Catalog backend is usable (see temporary-catalog.ts).
      this.product.set(await temporaryOrCatalogProduct(this.slug, async () => (await this.delegates.product.getProductBySlugAsync(this.slug)).product));
    } catch (error) {
      this.product.set(undefined);
      this.failure.set(productLoadFailure(error));
    } finally {
      this.loading.set(false);
    }
  }

  protected override async onInit(routeParams?: IProductRouteParams, queryParams?: IProductQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    this.slug = routeParams?.slug ?? '';
    await this.loadProduct();
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<IProductRouteParams, IProductQueryParams>) {
    super.onParamsChange(change);
    const slug = change.routeParams?.slug;
    if (!change.firstChange && slug && slug !== this.slug) {
      this.slug = slug;
      await this.loadProduct();
    }
  }
}
