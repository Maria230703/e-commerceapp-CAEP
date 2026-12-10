import { ProductCategory } from 'src/app/applications/storefront/models/catalog/product-category.enum';
import { CATEGORY_FILTERS, ICatalogItem, SORT_OPTIONS, loadCatalog, viewProducts } from './catalog-view';

const item = (slug: string, name: string, category: ProductCategory, priceCents: number, sortOrder: number, description = ''): ICatalogItem =>
  ({ slug, name, category, priceCents, sortOrder, description });

/** The six seeded products, shuffled on purpose so that the order always comes from the sort. */
const SHOP: ICatalogItem[] = [
  item('vaso-duna', 'Vaso Duna', ProductCategory.Oggettistica, 3400, 4, 'Ceramica smaltata a mano con finitura opaca.'),
  item('cornice-atelier', 'Cornice Atelier', ProductCategory.Cornici, 2900, 6, 'Profilo in plastica con vetro antiriflesso.'),
  item('lampada-lume', 'Lampada Lume', ProductCategory.Arredo, 8900, 1, 'Paralume in lino e base in metallo. Luce calda e diffusa.'),
  item('candela-vaniglia', 'Candela Vaniglia', ProductCategory.Oggettistica, 2200, 5, 'Cera vegetale in vasetto di vetro riutilizzabile.'),
  item('specchio-orbita', 'Specchio Orbita', ProductCategory.Arredo, 11900, 2, 'Specchio tondo con bordo sottile in metallo.'),
  item('portavaso-trama', 'Portavaso Trama', ProductCategory.Arredo, 4500, 3, 'Intreccio in rattan naturale con fondo impermeabile.'),
];

const names = (items: ICatalogItem[]) => items.map((i) => i.name);

describe('viewProducts', () => {
  // §REQ:CTLG-BRWS-CTLG-8EWAEE
  it('shows the six products in the Catalog order with "Tutti" and "In evidenza"', () => {
    expect(names(viewProducts(SHOP, { category: 'all', sort: 'featured', search: '' }))).toEqual([
      'Lampada Lume', 'Specchio Orbita', 'Portavaso Trama', 'Vaso Duna', 'Candela Vaniglia', 'Cornice Atelier',
    ]);
  });

  // §REQ:CTLG-BRWS-CTLG-46UA9Y
  [
    { filter: 'all', count: 6 },
    { filter: 'arredo', count: 3 },
    { filter: 'oggettistica', count: 2 },
    { filter: 'cornici', count: 1 },
  ].forEach(({ filter, count }) => {
    it(`filter "${filter}" shows ${count} products`, () => {
      expect(viewProducts(SHOP, { category: filter as never, sort: 'featured', search: '' }).length).toBe(count);
    });
  });

  // §REQ:CTLG-BRWS-CTLG-956ETM
  [
    { sort: 'featured', order: ['Lampada Lume', 'Specchio Orbita', 'Portavaso Trama', 'Vaso Duna', 'Candela Vaniglia', 'Cornice Atelier'] },
    { sort: 'price-asc', order: ['Candela Vaniglia', 'Cornice Atelier', 'Vaso Duna', 'Portavaso Trama', 'Lampada Lume', 'Specchio Orbita'] },
    { sort: 'price-desc', order: ['Specchio Orbita', 'Lampada Lume', 'Portavaso Trama', 'Vaso Duna', 'Cornice Atelier', 'Candela Vaniglia'] },
    { sort: 'name', order: ['Candela Vaniglia', 'Cornice Atelier', 'Lampada Lume', 'Portavaso Trama', 'Specchio Orbita', 'Vaso Duna'] },
  ].forEach(({ sort, order }) => {
    it(`sorts by "${sort}"`, () => {
      expect(names(viewProducts(SHOP, { category: 'all', sort: sort as never, search: '' }))).toEqual(order);
    });
  });

  // §REQ:CTLG-BRWS-CTLG-956ETM a chosen filter still limits the products shown
  it('keeps the filter while sorting', () => {
    expect(names(viewProducts(SHOP, { category: 'arredo', sort: 'price-asc', search: '' }))).toEqual([
      'Portavaso Trama', 'Lampada Lume', 'Specchio Orbita',
    ]);
  });

  // §REQ:CTLG-BRWS-CTLG-8NZVCV
  it('search "lume" leaves only "Lampada Lume"', () => {
    expect(names(viewProducts(SHOP, { category: 'all', sort: 'featured', search: 'lume' }))).toEqual(['Lampada Lume']);
  });

  // §REQ:CTLG-BRWS-CTLG-8NZVCV
  it('search ignores case and surrounding spaces, and also reads the description', () => {
    expect(names(viewProducts(SHOP, { category: 'all', sort: 'featured', search: '  CERAMICA ' }))).toEqual(['Vaso Duna']);
  });

  // §REQ:CTLG-BRWS-CTLG-8NZVCV
  it('search combines with the filter', () => {
    expect(viewProducts(SHOP, { category: 'cornici', sort: 'featured', search: 'lume' })).toEqual([]);
  });
});

describe('loadCatalog', () => {
  // §REQ:CTLG-BRWS-CTLG-9X3JGH
  it('answers the products when the Catalog service answers', async () => {
    expect(await loadCatalog(async () => SHOP)).toEqual({ items: SHOP, failed: false });
  });

  // §REQ:CTLG-BRWS-CTLG-9X3JGH
  it('answers no products and a failure when the Catalog service does not answer, so the page shows the error and a retry', async () => {
    expect(await loadCatalog(async () => { throw new Error('connection refused'); })).toEqual({ items: [], failed: true });
  });

  // §REQ:CTLG-BRWS-CTLG-9X3JGH
  it('succeeds again when the retry finds the service back', async () => {
    let up = false;
    const read = async () => { if (!up) { throw new Error('down'); } return SHOP; };

    expect((await loadCatalog(read)).failed).toBeTrue();
    up = true;

    expect((await loadCatalog(read)).items.length).toBe(6);
  });
});

describe('catalog view options', () => {
  // §REQ:CTLG-BRWS-CTLG-46UA9Y
  it('offers the four filters in the prototype order', () => {
    expect(CATEGORY_FILTERS.map((f) => f.label)).toEqual(['Tutti', 'Arredo', 'Oggettistica', 'Cornici']);
  });

  // §REQ:CTLG-BRWS-CTLG-956ETM
  it('offers the four sort labels, "In evidenza" first', () => {
    expect(SORT_OPTIONS.map((o) => o.label)).toEqual(['In evidenza', 'Prezzo: basso - alto', 'Prezzo: alto - basso', 'Nome']);
  });
});
