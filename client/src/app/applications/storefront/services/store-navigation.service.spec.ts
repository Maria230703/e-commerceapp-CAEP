import { TestBed } from '@angular/core/testing';
import { NavigationService } from '@caep/ng-core';
import { StoreNavigationService } from './store-navigation.service';

describe('StoreNavigationService', () => {
  let navigate: jasmine.Spy;
  let service: StoreNavigationService;

  beforeEach(() => {
    navigate = jasmine.createSpy('navigate').and.resolveTo(true);
    TestBed.configureTestingModule({ providers: [{ provide: NavigationService, useValue: { navigate } }] });
    service = TestBed.inject(StoreNavigationService);
  });

  // §REQ:CART-OVRV-65FQ5E
  it('opens the cart page', async () => {
    await service.toCart();
    expect(navigate).toHaveBeenCalledWith({ application: 'storefront', domain: 'cart', scenario: 'cart-overview', state: 'cart' });
  });

  // §REQ:CART-OVRV-65FQ5E
  it('goes back to the catalogue', async () => {
    await service.toCatalog();
    expect(navigate).toHaveBeenCalledWith({ application: 'storefront', domain: 'catalog', scenario: 'browse-catalog', state: 'catalog' });
  });

  // §REQ:CART-OVRV-6H2TA2
  it('goes to the payment page', async () => {
    await service.toPayment();
    expect(navigate).toHaveBeenCalledWith({ application: 'storefront', domain: 'checkout', scenario: 'payment-details', state: 'details' });
  });
});
