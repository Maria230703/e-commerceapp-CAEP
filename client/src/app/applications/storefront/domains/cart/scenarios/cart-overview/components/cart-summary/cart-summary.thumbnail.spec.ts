import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartSummaryComponent, ICartLineView } from './cart-summary.component';
import { frameLineView } from '../../services/cart-frame-view';

const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const DUNA: ICartLineView = { slug: 'vaso-duna', name: 'Vaso Duna', imageUrl: PIXEL, unitCents: 3400, quantity: 1, isFavourite: false };

describe('CartSummaryComponent line pictures', () => {
  let fixture: ComponentFixture<CartSummaryComponent>;
  let host: HTMLElement;

  const render = (lines: ICartLineView[]) => {
    fixture.componentRef.setInput('lines', lines);
    fixture.detectChanges();
  };
  const thumb = (i = 0) => host.querySelectorAll<HTMLElement>('[data-test="line"]')[i].querySelector<HTMLElement>('[data-test="thumb"]')!;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CartSummaryComponent] }).compileComponents();
    fixture = TestBed.createComponent(CartSummaryComponent);
    host = fixture.nativeElement;
    document.body.appendChild(host);
  });

  afterEach(() => host.remove());

  // §REQ:CART-OVRV-5GDXUH
  it('shows the photo of the product left of the name, 72 by 72 px, rounded by 8 px, covering without distortion', () => {
    render([DUNA]);

    const img = thumb() as HTMLImageElement;
    expect(img.tagName).toBe('IMG');
    expect(img.getAttribute('src')).toBe(PIXEL);
    const box = img.getBoundingClientRect();
    expect(Math.round(box.width)).toBe(72);
    expect(Math.round(box.height)).toBe(72);
    const style = getComputedStyle(img);
    expect(style.borderTopLeftRadius).toBe('8px');
    expect(style.objectFit).toBe('cover');
    const name = host.querySelector('[data-test="line"] .cart-item-name')!.getBoundingClientRect();
    expect(box.right).toBeLessThanOrEqual(name.left + 1);
  });

  // §REQ:CART-OVRV-5GDXUH
  it('gives the photo the product name as alternative text', () => {
    render([DUNA]);

    expect(thumb().getAttribute('alt')).toBe('Vaso Duna');
  });

  // §REQ:CART-OVRV-6R5RKH
  it('shows the small copy of the photo on a custom frame line', () => {
    render([frameLineView({ slug: 'f1', quantity: 1, frame: { size: '13x18', profile: 'Classico', mat: 'Bianco', photoName: 'mare.jpg', photoDataUrl: PIXEL, unitCents: 3090 } })]);

    expect(thumb().tagName).toBe('IMG');
    expect(thumb().getAttribute('src')).toBe(PIXEL);
  });

  // §REQ:CART-OVRV-6R5RKH
  it('shows a decorative cream square without text on a custom frame line with no photo', () => {
    render([frameLineView({ slug: 'f1', quantity: 1, frame: { size: '13x18', profile: 'Classico', mat: 'Bianco', unitCents: 3090 } })]);

    const square = thumb();
    expect(square.tagName).not.toBe('IMG');
    expect(square.textContent!.trim()).toBe('');
    expect(square.getAttribute('aria-hidden')).toBe('true');
    expect(Math.round(square.getBoundingClientRect().width)).toBe(72);
  });

  // §REQ:CART-OVRV-5WGTZG
  it('replaces a picture that fails to load with the neutral square, and the line stays usable', () => {
    render([{ ...DUNA, imageUrl: '/assets/products/non-esiste.jpeg' }]);
    thumb().dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(thumb().tagName).not.toBe('IMG');
    expect(thumb().textContent!.trim()).toBe('');
    for (const test of ['qty-up', 'qty-down', 'save-favourite', 'remove']) {
      expect(host.querySelector(`[data-test="${test}"]`)).not.toBeNull();
    }
  });

  // §REQ:CART-OVRV-5WGTZG
  it('shows the neutral square when the line has no picture at all', () => {
    render([{ ...DUNA, imageUrl: '' }]);

    expect(thumb().tagName).not.toBe('IMG');
  });

  // §REQ:CART-OVRV-4MC5XY
  it('keeps the photo beside the name and every button inside the card on a narrow screen', () => {
    host.style.display = 'block';
    host.style.width = '360px';
    render([DUNA]);

    const card = host.querySelector('[data-test="line"]')!.getBoundingClientRect();
    const name = host.querySelector('[data-test="line"] .cart-item-name')!.getBoundingClientRect();
    expect(thumb().getBoundingClientRect().right).toBeLessThanOrEqual(name.left + 1);
    expect(Math.abs(thumb().getBoundingClientRect().top - name.top)).toBeLessThan(40);
    for (const test of ['qty-up', 'qty-down', 'save-favourite', 'remove']) {
      const b = host.querySelector(`[data-test="${test}"]`)!.getBoundingClientRect();
      expect(b.right).toBeLessThanOrEqual(card.right + 0.5);
      expect(b.left).toBeGreaterThanOrEqual(card.left - 0.5);
    }
  });
});
