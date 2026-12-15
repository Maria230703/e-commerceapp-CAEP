import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductGalleryComponent } from './product-gallery.component';

const photos = (slug: string, n: number): string[] => Array.from({ length: n }, (_, i) => `/assets/product-images/${slug}-${i + 1}.jpg`);

describe('ProductGalleryComponent', () => {
  let fixture: ComponentFixture<ProductGalleryComponent>;
  const root = () => fixture.nativeElement as HTMLElement;
  const el = (test: string) => root().querySelector<HTMLElement>(`[data-test="${test}"]`);
  const thumbs = () => Array.from(root().querySelectorAll<HTMLButtonElement>('[data-test="thumbnail"]'));
  const status = () => el('status')!.textContent!.trim();

  const render = (name = 'Lampada Lume', images = photos('lampada-lume', 4)) => {
    fixture = TestBed.createComponent(ProductGalleryComponent);
    fixture.componentRef.setInput('name', name);
    fixture.componentRef.setInput('images', images);
    fixture.detectChanges();
  };
  const tap = (test: string) => {
    el(test)!.click();
    fixture.detectChanges();
  };

  beforeEach(() => TestBed.configureTestingModule({ imports: [ProductGalleryComponent] }));

  // §REQ:CTLG-PRDC-DTL-4ABQNA
  it('opens on photo 1 with the arrows and one thumbnail per photo', () => {
    render();

    expect(status()).toBe('Foto 1 di 4');
    expect(el('previous')).not.toBeNull();
    expect(el('next')).not.toBeNull();
    expect(thumbs().length).toBe(4);
  });

  // §REQ:CTLG-PRDC-DTL-4ABQNA
  it('shows as many thumbnails as the product has photos', () => {
    render('Cornice Atelier', photos('cornice-atelier', 2));

    expect(thumbs().length).toBe(2);
    expect(status()).toBe('Foto 1 di 2');
  });

  // §REQ:CTLG-PRDC-DTL-6ARR7K
  it('slides forward to the next photo', () => {
    render();

    tap('next');

    expect(status()).toBe('Foto 2 di 4');
    expect(el('track')!.style.transform).toBe('translateX(-100%)');
  });

  // §REQ:CTLG-PRDC-DTL-7Q8ZWM
  it('wraps to photo 1 after the last photo', () => {
    render('Specchio Orbita', photos('specchio-orbita', 2));

    tap('next');
    tap('next');

    expect(status()).toBe('Foto 1 di 2');
    expect(el('track')!.style.transform).toBe('translateX(0%)');
  });

  // §REQ:CTLG-PRDC-DTL-9RHQCA
  it('slides back to the previous photo', () => {
    render();
    tap('next');

    tap('previous');

    expect(status()).toBe('Foto 1 di 4');
  });

  // §REQ:CTLG-PRDC-DTL-3TS3YU
  it('goes from photo 1 to the last photo with the left arrow', () => {
    render('Candela Vaniglia', photos('candela-vaniglia', 3));

    tap('previous');

    expect(status()).toBe('Foto 3 di 3');
  });

  // §REQ:CTLG-PRDC-DTL-48FXTE
  it('shows the tapped thumbnail in the main frame and marks it as the selected one', () => {
    render();
    tap('next');

    thumbs()[0].click();
    fixture.detectChanges();

    expect(status()).toBe('Foto 1 di 4');
    expect(thumbs()[0].getAttribute('aria-pressed')).toBe('true');
    expect(thumbs()[0].classList).toContain('is-selected');
    expect(thumbs()[1].getAttribute('aria-pressed')).toBe('false');
    expect(thumbs()[1].classList).not.toContain('is-selected');
  });

  // §REQ:CTLG-PRDC-DTL-8DNBUA
  it('gives each arrow an accessible name and a cream circle', () => {
    render();

    expect(el('previous')!.tagName).toBe('BUTTON');
    expect(el('next')!.tagName).toBe('BUTTON');
    expect(el('previous')!.getAttribute('aria-label')).toBe('Foto precedente');
    expect(el('next')!.getAttribute('aria-label')).toBe('Foto successiva');
    expect(el('previous')!.classList).toContain('arrow');
  });

  // §REQ:CTLG-PRDC-DTL-4ABQNA
  it('names every photo after the product', () => {
    render();

    const alts = Array.from(root().querySelectorAll('img.slide')).map((i) => i.getAttribute('alt'));
    expect(alts.length).toBe(4);
    expect(alts.every((a) => !!a && a.includes('Lampada Lume'))).toBeTrue();
    expect(thumbs().every((t) => t.getAttribute('aria-label')!.includes('Lampada Lume'))).toBeTrue();
  });
});
