import { ProductCategory } from 'src/app/applications/storefront/models/catalog/product-category.enum';
import { TEMPORARY_PRODUCTS, temporaryProductBySlug } from './temporary-catalog';

// TEMPORARY-CATALOG: delete this spec together with temporary-catalog.ts when the Catalog backend is usable.
describe('temporary-catalog', () => {
  const bySlug = (slug: string) => TEMPORARY_PRODUCTS.find((p) => p.slug === slug)!;

  // §REQ:CTLG-BRWS-CTLG-8EWAEE
  it('holds the six products, in the featured order', () => {
    expect(TEMPORARY_PRODUCTS.map((p) => p.slug)).toEqual([
      'lampada-lume', 'specchio-orbita', 'portavaso-trama', 'vaso-duna', 'candela-vaniglia', 'cornice-atelier',
    ]);
    expect(TEMPORARY_PRODUCTS.map((p) => p.sortOrder)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  // §REQ:CTLG-BRWS-CTLG-7QYPVD
  it('gives each product the price in cents of the supplied table', () => {
    expect(TEMPORARY_PRODUCTS.map((p) => p.priceCents)).toEqual([8900, 11900, 4500, 3400, 2200, 2900]);
  });

  // §REQ:CTLG-PRDC-DTL-4ABQNA
  it('points every photo to the renamed files, without spaces, one per photo supplied', () => {
    expect(bySlug('lampada-lume').imageUrls).toEqual([1, 2, 3, 4].map((n) => `/assets/products/lampada-lume-${n}.jpeg`));
    expect(bySlug('specchio-orbita').imageUrls.length).toBe(2);
    expect(bySlug('portavaso-trama').imageUrls.length).toBe(3);
    expect(bySlug('vaso-duna').imageUrls.length).toBe(2);
    expect(bySlug('candela-vaniglia').imageUrls.length).toBe(3);
    expect(bySlug('cornice-atelier').imageUrls.length).toBe(2);
    for (const p of TEMPORARY_PRODUCTS) {
      for (const url of p.imageUrls) {
        expect(url).toMatch(/^\/assets\/products\/[a-z0-9-]+-\d\.jpeg$/);
      }
    }
  });

  // §REQ:CTLG-PRDC-DTL-9GYCWP
  it('has a colour only for the Vaso Duna', () => {
    expect(TEMPORARY_PRODUCTS.filter((p) => p.color).map((p) => p.slug)).toEqual(['vaso-duna']);
    expect(bySlug('vaso-duna').color).toBe('bianco latte e arancione');
  });

  // §REQ:CTLG-BRWS-CTLG-7QYPVD
  it('invents no badge: the Cornice Atelier has none because the table says it is missing', () => {
    expect(bySlug('cornice-atelier').badge).toBeFalsy();
    expect(bySlug('lampada-lume').badge).toBe('Design');
  });

  // §REQ:CTLG-BRWS-CTLG-46UA9Y
  it('uses the categories of the supplied table', () => {
    expect(TEMPORARY_PRODUCTS.map((p) => p.category)).toEqual([
      ProductCategory.Arredo, ProductCategory.Arredo, ProductCategory.Oggettistica,
      ProductCategory.Oggettistica, ProductCategory.Oggettistica, ProductCategory.Cornici,
    ]);
  });

  // §REQ:CTLG-PRDC-DTL-9S33AH
  it('finds a product by its slug', () => {
    expect(temporaryProductBySlug('candela-vaniglia').name).toBe('Candela Vaniglia');
  });

  // §REQ:CTLG-PRDC-DTL-4GKM3W
  it('answers an unknown slug like the Catalog does: a client error', () => {
    expect(() => temporaryProductBySlug('divano-che-non-esiste')).toThrowMatching((e) => (e as { status?: number }).status === 404);
  });
});
