import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { CartService } from './cart.service';
import { FavouritesService } from './favourites.service';

const DUNA = 'vaso-duna';
const LUME = 'lampada-lume';

/** Fresh service instances over the same localStorage, as after a page reload. */
function reload(): CartService {
  TestBed.resetTestingModule();
  return TestBed.inject(CartService);
}

describe('CartService', () => {
  let cart: CartService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
    cart = TestBed.inject(CartService);
  });

  // §REQ:CART-STT-3M5BW4
  it('adds a product from its page: one line, count 1', () => {
    cart.add(DUNA);
    expect(cart.lines()).toEqual([{ slug: DUNA, quantity: 1 }]);
    expect(cart.count()).toBe(1);
  });

  // §REQ:CART-STT-9WNYMW
  it('adding the same product twice keeps one line with quantity 2', () => {
    cart.add(DUNA);
    cart.add(DUNA);
    expect(cart.lines()).toEqual([{ slug: DUNA, quantity: 2 }]);
    expect(cart.count()).toBe(2);
  });

  // §REQ:CART-STT-29SES6
  it('survives a reload', () => {
    cart.add(DUNA);
    const reloaded = reload();
    expect(reloaded.lines()).toEqual([{ slug: DUNA, quantity: 1 }]);
  });

  // §REQ:CART-STT-389BX9
  it('toggle adds, marks the product as in cart and shows the confirmation for 3 seconds', fakeAsync(() => {
    cart.toggle(LUME);
    expect(cart.has(LUME)).toBeTrue();
    expect(cart.has(DUNA)).toBeFalse();
    expect(cart.notice()).toEqual({ message: 'Aggiunto al carrello', linkLabel: 'Vedi carrello' });
    tick(2999);
    expect(cart.notice()).not.toBeNull();
    tick(1);
    expect(cart.notice()).toBeNull();
  }));

  // §REQ:CART-STT-9SRGSD §REQ:CTLG-PRDC-DTL-34MZ43
  it('a second toggle removes the product', () => {
    cart.toggle(LUME);
    cart.toggle(LUME);
    expect(cart.has(LUME)).toBeFalse();
    expect(cart.lines()).toEqual([]);
  });

  // §REQ:CART-STT-7QPBXM
  it('removing a line from the cart makes the product addable again', () => {
    cart.add(LUME);
    cart.remove(LUME);
    expect(cart.has(LUME)).toBeFalse();
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-8CKZBH
  it('empties the cart after a placed order, and stays empty after a reload', () => {
    cart.add(DUNA);
    cart.add(LUME);

    cart.clear();

    expect(cart.lines()).toEqual([]);
    expect(cart.count()).toBe(0);
    expect(reload().lines()).toEqual([]);
  });

  // §REQ:FVRT-OVRV-27WDEA
  it('adds only the missing products and confirms how many for 3 seconds', fakeAsync(() => {
    cart.add(DUNA);
    cart.addMissing([DUNA, LUME, 'cornice-atelier']);

    expect(cart.lines()).toEqual([{ slug: DUNA, quantity: 1 }, { slug: LUME, quantity: 1 }, { slug: 'cornice-atelier', quantity: 1 }]);
    expect(cart.notice()).toEqual({ message: '2 articoli aggiunti al carrello', linkLabel: 'Vedi carrello' });
    tick(3000);
    expect(cart.notice()).toBeNull();
  }));

  // §REQ:FVRT-OVRV-27WDEA
  it('confirms a single added product in the singular', fakeAsync(() => {
    cart.addMissing([LUME]);

    expect(cart.notice()?.message).toBe('1 articolo aggiunto al carrello');
    tick(3000);
  }));

  // §REQ:FVRT-OVRV-2KD263
  it('shows no confirmation when nothing is missing', () => {
    cart.add(DUNA);
    cart.addMissing([DUNA]);

    expect(cart.notice()).toBeNull();
    expect(cart.quantityOf(DUNA)).toBe(1);
  });

  // §REQ:CART-OVRV-7VMC2M
  it('sets the quantity of a line', () => {
    cart.add(DUNA);
    cart.setQuantity(DUNA, 3);
    expect(cart.quantityOf(DUNA)).toBe(3);
  });

  // §REQ:CART-OVRV-9VN4JS
  it('lowering the quantity to zero removes the line', () => {
    cart.add(DUNA);
    cart.decrease(DUNA);
    expect(cart.has(DUNA)).toBeFalse();
    expect(cart.count()).toBe(0);
  });
});

describe('CartService move to favourites', () => {
  let cart: CartService;
  let favourites: FavouritesService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
    cart = TestBed.inject(CartService);
    favourites = TestBed.inject(FavouritesService);
  });

  // §REQ:CART-OVRV-5FS6DD
  it('moves a line to the favourites and shows an undo notice for 5 seconds', fakeAsync(() => {
    cart.add(DUNA);
    cart.add(DUNA);
    cart.moveToFavourites(DUNA);
    expect(cart.has(DUNA)).toBeFalse();
    expect(favourites.has(DUNA)).toBeTrue();
    expect(cart.count()).toBe(0);
    expect(favourites.count()).toBe(1);
    expect(cart.moveNotice()).toEqual({ message: 'Spostato nei preferiti', undoLabel: 'Annulla' });
    tick(5000);
    expect(cart.moveNotice()).toBeNull();
  }));

  // §REQ:CART-OVRV-63W3MV
  it('undo restores the line with its quantity and removes the favourite it added', fakeAsync(() => {
    cart.add(DUNA);
    cart.add(DUNA);
    cart.moveToFavourites(DUNA);
    cart.undoMove();
    expect(cart.quantityOf(DUNA)).toBe(2);
    expect(favourites.has(DUNA)).toBeFalse();
    expect(cart.moveNotice()).toBeNull();
    tick(5000);
  }));

  // §REQ:CART-OVRV-63W3MV
  it('undo keeps a favourite that was already there', fakeAsync(() => {
    favourites.add(DUNA);
    cart.add(DUNA);
    cart.moveToFavourites(DUNA);
    cart.undoMove();
    expect(cart.has(DUNA)).toBeTrue();
    expect(favourites.has(DUNA)).toBeTrue();
    tick(5000);
  }));

  // §REQ:CART-OVRV-8EA7NN
  it('knows when a cart product is already a favourite', () => {
    cart.add(DUNA);
    favourites.add(DUNA);
    expect(favourites.has(DUNA)).toBeTrue();
  });
});
