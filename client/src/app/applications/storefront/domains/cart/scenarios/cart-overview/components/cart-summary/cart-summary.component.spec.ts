import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartSummaryComponent, ICartLineView } from './cart-summary.component';
import { Quote } from 'src/app/applications/storefront/models/orders/quote.interface';

const DUNA: ICartLineView = {
  slug: 'vaso-duna', name: 'Vaso Duna', imageUrl: '', unitCents: 3400, quantity: 1, isFavourite: false,
};

function quote(subtotalCents: number): Quote {
  const shippingCents = subtotalCents >= 7900 ? 0 : 490;
  return {
    subtotalCents, shippingCents, discountCents: 0, totalCents: subtotalCents + shippingCents,
    freeShippingRemainingCents: Math.max(0, 7900 - subtotalCents), couponApplied: false,
  };
}

describe('CartSummaryComponent', () => {
  let fixture: ComponentFixture<CartSummaryComponent>;
  let host: HTMLElement;

  const render = (lines: ICartLineView[], q: Quote | null = null, quoteError = false) => {
    fixture.componentRef.setInput('lines', lines);
    fixture.componentRef.setInput('quote', q);
    fixture.componentRef.setInput('quoteError', quoteError);
    fixture.detectChanges();
  };
  const el = (id: string) => host.querySelector<HTMLElement>(`[data-test="${id}"]`);
  const click = (id: string) => {
    const target = el(id)!;
    (target.querySelector('button') ?? target).click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CartSummaryComponent] }).compileComponents();
    fixture = TestBed.createComponent(CartSummaryComponent);
    host = fixture.nativeElement;
  });

  // §REQ:CART-OVRV-4MHMRA
  it('empty cart: shows the message and no payment button', () => {
    render([]);
    expect(el('empty')?.textContent).toContain('Il carrello è vuoto');
    expect(el('checkout')).toBeNull();
  });

  // §REQ:CART-OVRV-7VMC2M
  it('a line shows quantity times unit price', () => {
    render([{ ...DUNA, quantity: 3 }], quote(10200));
    expect(el('line-total')?.textContent).toContain('102,00');
  });

  // §REQ:CART-OVRV-7VMC2M
  it('raising the quantity emits the new quantity', () => {
    const emitted: [string, number][] = [];
    fixture.componentInstance.quantityChange.subscribe((e) => emitted.push([e.slug, e.quantity]));
    render([DUNA], quote(3400));
    click('qty-up');
    expect(emitted).toEqual([['vaso-duna', 2]]);
  });

  // §REQ:CART-OVRV-9VN4JS
  it('lowering a quantity of 1 emits zero', () => {
    const emitted: [string, number][] = [];
    fixture.componentInstance.quantityChange.subscribe((e) => emitted.push([e.slug, e.quantity]));
    render([DUNA], quote(3400));
    click('qty-down');
    expect(emitted).toEqual([['vaso-duna', 0]]);
  });

  // §REQ:CART-OVRV-5KRDPK
  it('quantity buttons are stacked: "+" above "-"', () => {
    render([DUNA], quote(3400));
    const up = el('qty-up')!.getBoundingClientRect();
    const down = el('qty-down')!.getBoundingClientRect();
    expect(up.bottom).toBeLessThanOrEqual(down.top + 1);
    expect(el('qty-up')?.textContent?.trim()).toBe('+');
    expect(el('qty-down')?.textContent?.trim()).toBe('-');
  });

  // §REQ:CART-OVRV-4KMT42
  [
    [3400, '4,90', '38,90'],
    [7890, '4,90', '83,80'],
    [7900, '0,00', '79,00'],
    [12300, '0,00', '123,00'],
  ].forEach(([subtotal, shipping, total]) => {
    it(`shows the server quote: subtotal ${subtotal} cents -> shipping ${shipping}, total ${total}`, () => {
      render([DUNA], quote(subtotal as number));
      expect(el('shipping')?.textContent).toContain(shipping as string);
      expect(el('total')?.textContent).toContain(total as string);
    });
  });

  // §REQ:CART-OVRV-77VZC9
  it('free-shipping bar: 45,00 missing for Vaso Duna', () => {
    render([DUNA], quote(3400));
    expect(el('free-shipping')?.textContent).toContain('Ti mancano 45,00');
    expect(el('free-shipping')?.textContent).toContain('per la spedizione gratuita');
  });

  // §REQ:CART-OVRV-77VZC9
  it('free-shipping bar: unlocked for Lampada Lume', () => {
    render([{ ...DUNA, slug: 'lampada-lume', name: 'Lampada Lume', unitCents: 8900 }], quote(8900));
    expect(el('free-shipping')?.textContent).toContain('Spedizione gratuita sbloccata');
  });

  // §REQ:CART-OVRV-6H2TA2
  it('"Vai al pagamento" emits the checkout request', () => {
    let fired = 0;
    fixture.componentInstance.checkout.subscribe(() => fired++);
    render([DUNA], quote(3400));
    expect(el('checkout')?.textContent).toContain('Vai al pagamento');
    click('checkout');
    expect(fired).toBe(1);
  });

  // §REQ:CART-OVRV-2XKDDH
  it('quote unavailable: explains it and hides the payment button', () => {
    render([DUNA], null, true);
    expect(el('quote-error')?.textContent).toContain('totale');
    expect(el('checkout')).toBeNull();
  });

  // §REQ:CART-OVRV-5FS6DD
  it('"Salva nei preferiti" emits the slug of its line', () => {
    const emitted: string[] = [];
    fixture.componentInstance.saveToFavourites.subscribe((slug) => emitted.push(slug));
    render([{ ...DUNA, quantity: 2 }], quote(6800));
    expect(el('save-favourite')?.textContent).toContain('Salva nei preferiti');
    click('save-favourite');
    expect(emitted).toEqual(['vaso-duna']);
  });

  // §REQ:CART-OVRV-8EA7NN
  it('a product already among the favourites: disabled "Già nei preferiti", "Rimuovi" unchanged', () => {
    render([{ ...DUNA, isFavourite: true }], quote(3400));
    const button = el('save-favourite')!.querySelector('button')!;
    expect(el('save-favourite')?.textContent).toContain('Già nei preferiti');
    expect(button.disabled).toBeTrue();
    expect(el('remove')?.textContent).toContain('Rimuovi');
  });
});
