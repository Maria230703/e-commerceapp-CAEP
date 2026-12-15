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

  // §REQ:CART-OVRV-65FQ5E §REQ:RTRN-INFO-9Z5N9X §REQ:RTRN-RTRN-RQST-7PV4Z4 §REQ:CTLG-PRDC-DTL-5NH7E7 §REQ:CTLG-BRWS-CTLG-LOOK-SCN-3HV2PN
  it('goes back to the catalogue', async () => {
    await service.toCatalog();
    expect(navigate).toHaveBeenCalledWith({ application: 'storefront', domain: 'catalog', scenario: 'browse-catalog', state: 'catalog' });
  });

  // §REQ:LYT-HDR-AND-LYT-6H562R
  it('opens the favourites page', async () => {
    await service.toFavourites();
    expect(navigate).toHaveBeenCalledWith({ application: 'storefront', domain: 'favourites', scenario: 'favourites-overview', state: 'favourites' });
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-4K2RWB
  it('opens the product page of a product by its slug', async () => {
    await service.toProduct('lampada-lume');
    expect(navigate).toHaveBeenCalledWith({
      application: 'storefront', domain: 'catalog', scenario: 'product-detail', state: 'product', routeParams: ['lampada-lume'],
    });
  });

  // §REQ:CART-OVRV-6H2TA2
  it('goes to the payment page', async () => {
    await service.toPayment();
    expect(navigate).toHaveBeenCalledWith({ application: 'storefront', domain: 'checkout', scenario: 'payment-details', state: 'details' });
  });

  // §REQ:RTRN-INFO-8V5PAB §REQ:RTRN-RTRN-RQST-7FR54D
  it('opens the information page "Resi e recesso"', async () => {
    await service.toReturnsInfo();
    expect(navigate).toHaveBeenCalledWith({ application: 'storefront', domain: 'returns', scenario: 'returns-info', state: 'info' });
  });

  // §REQ:RTRN-INFO-8V5PAB §REQ:RTRN-RTRN-RQST-7FR54D
  it('opens step 1 of the return request', async () => {
    await service.toReturnRequest();
    expect(navigate).toHaveBeenCalledWith({ application: 'storefront', domain: 'returns', scenario: 'return-request', state: 'lookup' });
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-8CKZBH
  it('goes to the order outcome page', async () => {
    await service.toOrderConfirmation();
    expect(navigate).toHaveBeenCalledWith({ application: 'storefront', domain: 'checkout', scenario: 'order-confirmation', state: 'confirmed' });
  });
});
