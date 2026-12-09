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

  /** §REQ:CART-OVRV-6H2TA2 Opens the shipping data and payment page. */
  public toPayment(): Promise<boolean> {
    return this.navigation.navigate({ application: 'storefront', domain: 'checkout', scenario: 'payment-details', state: 'details' });
  }
}
