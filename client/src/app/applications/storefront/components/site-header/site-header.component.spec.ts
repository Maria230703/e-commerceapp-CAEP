import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SiteHeaderComponent } from './site-header.component';
import { CartService } from '../../services/cart.service';
import { FavouritesService } from '../../services/favourites.service';
import { StoreNavigationService } from '../../services/store-navigation.service';
import { CatalogSearchService } from '../../services/catalog-search.service';

describe('SiteHeaderComponent', () => {
  let fixture: ComponentFixture<SiteHeaderComponent>;
  let host: HTMLElement;
  let cart: CartService;
  let favourites: FavouritesService;
  let nav: jasmine.SpyObj<StoreNavigationService>;

  const el = (id: string) => host.querySelector<HTMLElement>(`[data-test="${id}"]`);

  beforeEach(async () => {
    localStorage.clear();
    nav = jasmine.createSpyObj('StoreNavigationService', ['toCart', 'toCatalog', 'toPayment']);
    nav.toCart.and.resolveTo(true);
    nav.toCatalog.and.resolveTo(true);
    await TestBed.configureTestingModule({
      imports: [SiteHeaderComponent],
      providers: [{ provide: StoreNavigationService, useValue: nav }],
    }).compileComponents();
    cart = TestBed.inject(CartService);
    favourites = TestBed.inject(FavouritesService);
    fixture = TestBed.createComponent(SiteHeaderComponent);
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  // §REQ:LYT-HDR-AND-LYT-55U9UT
  it('shows the "E" logo with the text "Shop" and leads to the catalogue', () => {
    expect(el('logo')?.textContent).toContain('E');
    expect(el('brand')?.textContent).toContain('Shop');
    el('brand')!.click();
    expect(nav.toCatalog).toHaveBeenCalled();
  });

  // §REQ:LYT-HDR-AND-LYT-6T94DY
  it('the cart is a pill with text and the number of articles', () => {
    cart.add('vaso-duna');
    cart.add('vaso-duna');
    fixture.detectChanges();
    expect(el('cart')?.textContent).toContain('Carrello');
    expect(el('cart-count')?.textContent?.trim()).toBe('2');
  });

  // §REQ:CART-OVRV-65FQ5E
  it('tapping the cart button opens the cart page', () => {
    el('cart')!.click();
    expect(nav.toCart).toHaveBeenCalled();
  });

  // §REQ:LYT-HDR-AND-LYT-6H562R
  it('the favourites dot appears only above zero', () => {
    expect(el('favourites')?.getAttribute('aria-label')).toBe('Preferiti');
    expect(el('favourites-count')).toBeNull();
    favourites.add('vaso-duna');
    favourites.add('lampada-lume');
    fixture.detectChanges();
    expect(el('favourites-count')?.textContent?.trim()).toBe('2');
  });

  // §REQ:CART-STT-389BX9
  it('after adding, the header shows "Aggiunto al carrello" with "Vedi carrello"', () => {
    expect(el('cart-notice')).toBeNull();
    cart.toggle('lampada-lume');
    fixture.detectChanges();
    expect(el('cart-notice')?.textContent).toContain('Aggiunto al carrello');
    expect(el('cart-notice-link')?.textContent).toContain('Vedi carrello');
    el('cart-notice-link')!.click();
    expect(nav.toCart).toHaveBeenCalled();
    expect(el('cart-notice-live')?.getAttribute('role')).toBe('status');
  });

  // §REQ:LYT-HDR-AND-LYT-5WYKV4
  it('the search field shows the hint "Es. lampada, vaso..." and a name for screen readers', () => {
    const input = el('search') as HTMLInputElement;
    expect(input.placeholder).toBe('Es. lampada, vaso...');
    expect(input.getAttribute('aria-label')).toBeTruthy();
  });

  // §REQ:LYT-HDR-AND-LYT-5WYKV4 §REQ:CTLG-BRWS-CTLG-8NZVCV
  it('typing updates the shared search query while typing', () => {
    const search = TestBed.inject(CatalogSearchService);
    const input = el('search') as HTMLInputElement;

    input.value = 'lume';
    input.dispatchEvent(new Event('input'));

    expect(search.query()).toBe('lume');
  });

  // §REQ:LYT-HDR-AND-LYT-5WYKV4
  it('pressing Enter in the search field goes to the catalogue', () => {
    const input = el('search') as HTMLInputElement;
    input.value = 'vaso';
    input.dispatchEvent(new Event('input'));

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));

    expect(nav.toCatalog).toHaveBeenCalled();
    expect(TestBed.inject(CatalogSearchService).query()).toBe('vaso');
  });

  // §REQ:LYT-HDR-AND-LYT-7YBETJ
  it('every header control has a name and a touch area of at least 44 pixels', () => {
    ['brand', 'favourites', 'cart'].forEach((id) => {
      const target = el(id)!;
      const box = target.getBoundingClientRect();
      expect(box.height).toBeGreaterThanOrEqual(44, id);
      expect(box.width).toBeGreaterThanOrEqual(44, id);
      expect(target.getAttribute('aria-label') || target.textContent?.trim()).toBeTruthy();
    });
  });
});
