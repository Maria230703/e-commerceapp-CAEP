import { Injectable, inject } from '@angular/core';
import { NavigationService } from '@caep/ng-core';

/**
 * Cross-scenario links of the storefront. The C4 model cannot hold a transition between states of
 * different scenarios, so these go through the CAEP NavigationService with explicit segments.
 */
@Injectable({ providedIn: 'root' })
export class StoreNavigationService {
  private readonly navigation = inject(NavigationService);

  /** §REQ:CART-OVRV-65FQ5E Opens the cart page. */
  public toCart(): Promise<boolean> {
    return this.navigation.navigate({ application: 'storefront', domain: 'cart', scenario: 'cart-overview', state: 'cart' });
  }

  /** §REQ:CART-OVRV-65FQ5E Opens the catalogue (the "Scopri" page). */
  public toCatalog(): Promise<boolean> {
    return this.navigation.navigate({ application: 'storefront', domain: 'catalog', scenario: 'browse-catalog', state: 'catalog' });
  }

  /** §REQ:LYT-HDR-AND-LYT-6H562R Opens the favourites page. */
  public toFavourites(): Promise<boolean> {
    return this.navigation.navigate({ application: 'storefront', domain: 'favourites', scenario: 'favourites-overview', state: 'favourites' });
  }

  /** §REQ:CTLG-BRWS-CTLG-LOOK-SCN-4K2RWB Opens the product page of a product, identified by its slug. */
  public toProduct(slug: string): Promise<boolean> {
    return this.navigation.navigate({
      application: 'storefront', domain: 'catalog', scenario: 'product-detail', state: 'product', routeParams: [slug],
    });
  }

  /** §REQ:PRSN-CRNC-TMM-010 Opens the page "Crea la tua cornice". */
  public toFrameConfigurator(): Promise<boolean> {
    return this.navigation.navigate({ application: 'storefront', domain: 'catalog', scenario: 'frame-configurator', state: 'configurator' });
  }

  /** §REQ:RTRN-INFO-8V5PAB §REQ:RTRN-RTRN-RQST-7FR54D Opens the information page "Resi e recesso". */
  public toReturnsInfo(): Promise<boolean> {
    return this.navigation.navigate({ application: 'storefront', domain: 'returns', scenario: 'returns-info', state: 'info' });
  }

  /** §REQ:RTRN-INFO-8V5PAB §REQ:RTRN-RTRN-RQST-7FR54D Opens step 1 of the return request, "Trova l'ordine". */
  public toReturnRequest(): Promise<boolean> {
    return this.navigation.navigate({ application: 'storefront', domain: 'returns', scenario: 'return-request', state: 'lookup' });
  }

  /** §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-8CKZBH Opens the order outcome page. */
  public toOrderConfirmation(): Promise<boolean> {
    return this.navigation.navigate({ application: 'storefront', domain: 'checkout', scenario: 'order-confirmation', state: 'confirmed' });
  }

  /** §REQ:CART-OVRV-6H2TA2 Opens the shipping data and payment page. */
  public toPayment(): Promise<boolean> {
    return this.navigation.navigate({ application: 'storefront', domain: 'checkout', scenario: 'payment-details', state: 'details' });
  }
}
