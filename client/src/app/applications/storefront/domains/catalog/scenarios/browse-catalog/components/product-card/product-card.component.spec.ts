import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCategory } from 'src/app/applications/storefront/models/catalog/product-category.enum';
import { IProductCardItem, ProductCardComponent } from './product-card.component';

const LUME: IProductCardItem = {
  slug: 'lampada-lume',
  name: 'Lampada Lume',
  badge: 'Design',
  description: 'Paralume in lino e base in metallo. Luce calda e diffusa.',
  priceCents: 8900,
  imageUrl: '/assets/product-images/lampada-lume-1.jpg',
  category: ProductCategory.Arredo,
};

describe('ProductCardComponent', () => {
  let fixture: ComponentFixture<ProductCardComponent>;

  const el = (test: string): HTMLElement | null => (fixture.nativeElement as HTMLElement).querySelector(`[data-test="${test}"]`);

  const render = (inputs: { isAdded?: boolean; isFavourite?: boolean } = {}, product: IProductCardItem = LUME) => {
    fixture = TestBed.createComponent(ProductCardComponent);
    fixture.componentRef.setInput('product', product);
    fixture.componentRef.setInput('isAdded', inputs.isAdded ?? false);
    fixture.componentRef.setInput('isFavourite', inputs.isFavourite ?? false);
    fixture.detectChanges();
  };

  beforeEach(() => TestBed.configureTestingModule({ imports: [ProductCardComponent] }));

  // §REQ:CTLG-BRWS-CTLG-7QYPVD
  it('shows image, badge, name, description and price', () => {
    render();

    expect(el('image')!.getAttribute('src')).toBe('/assets/product-images/lampada-lume-1.jpg');
    expect(el('badge')!.textContent!.trim()).toBe('Design');
    expect(el('name')!.textContent!.trim()).toBe('Lampada Lume');
    expect(el('description')!.textContent!.trim()).toBe('Paralume in lino e base in metallo. Luce calda e diffusa.');
    expect(el('price')!.textContent!.trim().replace(/\s/g, ' ')).toBe('89,00 €');
  });

  // §REQ:CTLG-BRWS-CTLG-7QYPVD
  it('shows the button "Aggiungi" and a heart button', () => {
    render();

    expect(el('add')!.textContent!.trim()).toBe('Aggiungi');
    expect(el('favourite')!.tagName).toBe('BUTTON');
  });

  // §REQ:CTLG-BRWS-CTLG-7QYPVD
  it('keeps the card when the product has no badge', () => {
    render({}, { ...LUME, badge: undefined });

    expect(el('badge')).toBeNull();
    expect(el('name')!.textContent!.trim()).toBe('Lampada Lume');
  });

  // §REQ:CTLG-BRWS-CTLG-3FB7KA
  it('turns the button cream and reads "Aggiunto" with a check when the product is in the cart', () => {
    render({ isAdded: true });

    const add = el('add')!;
    expect(add.textContent!.trim()).toBe('Aggiunto');
    expect(add.classList).toContain('is-added');
    expect(add.querySelector('svg')).not.toBeNull();
  });

  // §REQ:CTLG-BRWS-CTLG-3FB7KA
  it('shows "Aggiungi" without check when the product is not in the cart', () => {
    render({ isAdded: false });

    expect(el('add')!.classList).not.toContain('is-added');
    expect(el('add')!.querySelector('svg')).toBeNull();
  });

  // §REQ:CTLG-BRWS-CTLG-3FB7KA §REQ:CTLG-BRWS-CTLG-5EWA87
  it('emits the slug on every tap of the add button, so the host adds or removes', () => {
    render();
    const emitted: string[] = [];
    fixture.componentInstance.addToggle.subscribe((slug) => emitted.push(slug));

    el('add')!.click();
    fixture.componentRef.setInput('isAdded', true);
    fixture.detectChanges();
    el('add')!.click();

    expect(emitted).toEqual(['lampada-lume', 'lampada-lume']);
  });

  // §REQ:CTLG-BRWS-CTLG-7TQ9AK
  it('marks the heart active when the product is a favourite', () => {
    render({ isFavourite: true });

    expect(el('favourite')!.classList).toContain('is-favourite');
    expect(el('favourite')!.getAttribute('aria-pressed')).toBe('true');
  });

  // §REQ:CTLG-BRWS-CTLG-7TQ9AK
  it('leaves the heart inactive when the product is not a favourite', () => {
    render({ isFavourite: false });

    expect(el('favourite')!.classList).not.toContain('is-favourite');
    expect(el('favourite')!.getAttribute('aria-pressed')).toBe('false');
  });

  // §REQ:CTLG-PRDC-DTL-9S33AH
  it('emits the slug when the name or the image is tapped, so the host opens the product page', () => {
    render();
    const emitted: string[] = [];
    fixture.componentInstance.openProduct.subscribe((slug) => emitted.push(slug));

    el('open')!.click();
    el('image')!.click();

    expect(el('open')!.tagName).toBe('BUTTON');
    expect(el('name')!.textContent!.trim()).toBe('Lampada Lume');
    expect(emitted).toEqual(['lampada-lume', 'lampada-lume']);
  });

  // §REQ:CTLG-BRWS-CTLG-7TQ9AK
  it('emits the slug when the heart is tapped', () => {
    render();
    let emitted = '';
    fixture.componentInstance.favouriteToggle.subscribe((slug) => (emitted = slug));

    el('favourite')!.click();

    expect(emitted).toBe('lampada-lume');
  });
});
