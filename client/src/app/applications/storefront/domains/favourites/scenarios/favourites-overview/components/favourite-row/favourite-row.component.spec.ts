import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FavouriteRowComponent, IFavouriteRow } from './favourite-row.component';

const DUNA: IFavouriteRow = {
  slug: 'vaso-duna',
  name: 'Vaso Duna',
  priceCents: 3400,
  imageUrl: '/assets/product-images/vaso-duna-1.jpg',
};

describe('FavouriteRowComponent', () => {
  let fixture: ComponentFixture<FavouriteRowComponent>;

  const el = (test: string): HTMLElement | null => (fixture.nativeElement as HTMLElement).querySelector(`[data-test="${test}"]`);

  const render = (isAdded = false, row: IFavouriteRow = DUNA) => {
    fixture = TestBed.createComponent(FavouriteRowComponent);
    fixture.componentRef.setInput('row', row);
    fixture.componentRef.setInput('isAdded', isAdded);
    fixture.detectChanges();
  };

  beforeEach(() => TestBed.configureTestingModule({ imports: [FavouriteRowComponent] }));

  // §REQ:FVRT-OVRV-3F4AEB §REQ:FVRT-OVRV-3VVU3B
  it('shows the image next to the name and the price', () => {
    render();

    expect(el('image')!.getAttribute('src')).toBe('/assets/product-images/vaso-duna-1.jpg');
    expect(el('name')!.textContent!.trim()).toBe('Vaso Duna');
    expect(el('price')!.textContent!.trim().replace(/\s/g, ' ')).toBe('34,00 €');
  });

  // §REQ:FVRT-OVRV-3F4AEB
  it('shows "Aggiungi" when the product is not in the cart', () => {
    render(false);

    expect(el('add')!.textContent!.trim()).toBe('Aggiungi');
    expect(el('add')!.classList).not.toContain('is-added');
  });

  // §REQ:FVRT-OVRV-3F4AEB §REQ:FVRT-OVRV-2D6AW4
  it('turns the button into "Aggiunto" with a check when the product is in the cart', () => {
    render(true);

    expect(el('add')!.textContent!.trim()).toBe('Aggiunto');
    expect(el('add')!.classList).toContain('is-added');
    expect(el('add')!.querySelector('svg')).not.toBeNull();
  });

  // §REQ:FVRT-OVRV-2D6AW4
  it('emits the slug when the add button is tapped', () => {
    render();
    const emitted: string[] = [];
    fixture.componentInstance.addToggle.subscribe((s) => emitted.push(s));

    el('add')!.click();

    expect(emitted).toEqual(['vaso-duna']);
  });

  // §REQ:FVRT-OVRV-37KPMZ
  it('emits the slug when the heart is tapped, without asking confirmation', () => {
    render();
    const emitted: string[] = [];
    fixture.componentInstance.remove.subscribe((s) => emitted.push(s));

    el('heart')!.click();

    expect(emitted).toEqual(['vaso-duna']);
  });

  // §REQ:FVRT-OVRV-8HFCGK
  it('emits the slug when the name is tapped to open the product page', () => {
    render();
    const emitted: string[] = [];
    fixture.componentInstance.open.subscribe((s) => emitted.push(s));

    el('open')!.click();

    expect(emitted).toEqual(['vaso-duna']);
  });

  // §REQ:FVRT-OVRV-73GJ8E
  it('labels the add button with the full name of the product', () => {
    render(false);

    expect(el('add')!.getAttribute('aria-label')).toBe('Aggiungi Vaso Duna al carrello');
  });

  // §REQ:FVRT-OVRV-73GJ8E
  it('labels the add button of a product already in the cart with the remove label', () => {
    render(true);

    expect(el('add')!.getAttribute('aria-label')).toBe('Rimuovi Vaso Duna dal carrello');
  });

  // §REQ:FVRT-OVRV-977XFQ
  it('names the heart "Rimuovi Vaso Duna dai preferiti" and announces it as pressed', () => {
    render();

    expect(el('heart')!.tagName).toBe('BUTTON');
    expect(el('heart')!.getAttribute('aria-label')).toBe('Rimuovi Vaso Duna dai preferiti');
    expect(el('heart')!.getAttribute('aria-pressed')).toBe('true');
  });

  // §REQ:FVRT-OVRV-977XFQ
  it('makes the heart and the add button real buttons of at least 44 pixels', () => {
    render();
    document.body.appendChild(fixture.nativeElement);

    for (const test of ['heart', 'add']) {
      const box = el(test)!.getBoundingClientRect();
      expect(el(test)!.tagName).toBe('BUTTON');
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.width).toBeGreaterThanOrEqual(44);
    }
    fixture.nativeElement.remove();
  });
});
