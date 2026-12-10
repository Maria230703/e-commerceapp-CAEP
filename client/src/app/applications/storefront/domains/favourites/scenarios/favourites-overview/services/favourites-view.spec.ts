import { EMPTY_MESSAGE, favouriteRows, missingFromCart, IFavouriteSource, pageView } from './favourites-view';

const product = (slug: string, name: string, priceCents: number, image = `/assets/product-images/${slug}-1.jpg`): IFavouriteSource => ({
  slug, name, priceCents, imageUrls: [image],
});

const CATALOGUE = [
  product('vaso-duna', 'Vaso Duna', 3400),
  product('lampada-lume', 'Lampada Lume', 8900),
  product('cornice-atelier', 'Cornice Atelier', 2900),
];

describe('favourites-view', () => {
  // §REQ:FVRT-OVRV-3F4AEB
  it('lists each favourite with its image, name and price, in the order they were added', () => {
    const rows = favouriteRows(['cornice-atelier', 'vaso-duna'], CATALOGUE);

    expect(rows).toEqual([
      { slug: 'cornice-atelier', name: 'Cornice Atelier', priceCents: 2900, imageUrl: '/assets/product-images/cornice-atelier-1.jpg' },
      { slug: 'vaso-duna', name: 'Vaso Duna', priceCents: 3400, imageUrl: '/assets/product-images/vaso-duna-1.jpg' },
    ]);
  });

  // §REQ:FVRT-OVRV-2XP7YN
  it('skips a favourite that is no longer in the catalogue', () => {
    const rows = favouriteRows(['vaso-duna', 'prodotto-sparito'], CATALOGUE);

    expect(rows.map((r) => r.slug)).toEqual(['vaso-duna']);
  });

  // §REQ:FVRT-OVRV-2XP7YN
  it('returns no row when no favourite is left in the catalogue', () => {
    expect(favouriteRows(['prodotto-sparito'], CATALOGUE)).toEqual([]);
  });

  // §REQ:FVRT-OVRV-3F4AEB
  it('uses an empty image when the product has no photo', () => {
    const rows = favouriteRows(['vaso-duna'], [{ slug: 'vaso-duna', name: 'Vaso Duna', priceCents: 3400, imageUrls: [] }]);

    expect(rows[0].imageUrl).toBe('');
  });

  // §REQ:FVRT-OVRV-7WXJ7G
  it('invites the customer to tap the heart when there are no favourites', () => {
    expect(pageView({ loading: false, failed: false, rowCount: 0 })).toBe('empty');
    expect(EMPTY_MESSAGE).toBe('Tocca il cuore sugli oggetti che ti piacciono: li ritrovi tutti qui.');
  });

  // §REQ:FVRT-OVRV-7WXJ7G
  it('shows the list as soon as there is a favourite', () => {
    expect(pageView({ loading: false, failed: false, rowCount: 1 })).toBe('list');
  });

  // §REQ:FVRT-OVRV-5XWQYM
  it('shows the loading message instead of the list while the products load', () => {
    expect(pageView({ loading: true, failed: false, rowCount: 2 })).toBe('loading');
  });

  // §REQ:FVRT-OVRV-5XWQYM
  it('shows the error with Riprova, and neither the empty message nor the list, when loading fails', () => {
    expect(pageView({ loading: false, failed: true, rowCount: 0 })).toBe('error');
  });

  // §REQ:FVRT-OVRV-27WDEA
  it('names only the favourites that are not in the cart yet', () => {
    const rows = favouriteRows(['vaso-duna', 'lampada-lume', 'cornice-atelier'], CATALOGUE);

    expect(missingFromCart(rows, (slug) => slug === 'vaso-duna')).toEqual(['lampada-lume', 'cornice-atelier']);
  });

  // §REQ:FVRT-OVRV-2KD263
  it('names nothing when every favourite is in the cart', () => {
    const rows = favouriteRows(['vaso-duna'], CATALOGUE);

    expect(missingFromCart(rows, () => true)).toEqual([]);
  });

  // §REQ:FVRT-OVRV-2XP7YN
  it('does not name a favourite that left the catalogue', () => {
    const rows = favouriteRows(['vaso-duna', 'prodotto-sparito'], CATALOGUE);

    expect(missingFromCart(rows, () => false)).toEqual(['vaso-duna']);
  });
});
