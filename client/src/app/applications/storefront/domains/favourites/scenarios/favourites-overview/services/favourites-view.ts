/** The fields of a catalogue product the Preferiti page needs. */
export interface IFavouriteSource {
  slug: string;
  name: string;
  priceCents: number;
  imageUrls?: string[];
}

/** One row of the Preferiti page. */
export interface IFavouriteRowData {
  slug: string;
  name: string;
  priceCents: number;
  /** First photo of the product, empty when it has none. */
  imageUrl: string;
}

/**
 * §REQ:FVRT-OVRV-3F4AEB §REQ:FVRT-OVRV-2XP7YN Rows of the page: the favourites in the order they were added, joined with
 * the catalogue; a favourite whose product is no longer in the catalogue is skipped.
 */
export function favouriteRows(slugs: readonly string[], products: readonly IFavouriteSource[]): IFavouriteRowData[] {
  return slugs.flatMap((slug) => {
    const product = products.find((p) => p.slug === slug);
    return product ? [{ slug, name: product.name, priceCents: product.priceCents, imageUrl: product.imageUrls?.[0] ?? '' }] : [];
  });
}

/** §REQ:FVRT-OVRV-7WXJ7G Invitation shown when there are no favourites. */
export const EMPTY_MESSAGE = 'Tocca il cuore sugli oggetti che ti piacciono: li ritrovi tutti qui.';

/**
 * §REQ:FVRT-OVRV-7WXJ7G §REQ:FVRT-OVRV-5XWQYM What the page body shows: the loading message while the products load,
 * the error with "Riprova" when loading failed, the invitation when there is nothing to list, the list otherwise.
 */
export function pageView(state: { loading: boolean; failed: boolean; rowCount: number }): 'loading' | 'error' | 'empty' | 'list' {
  if (state.loading) {
    return 'loading';
  }
  if (state.failed) {
    return 'error';
  }
  return state.rowCount === 0 ? 'empty' : 'list';
}

/** §REQ:FVRT-OVRV-27WDEA §REQ:FVRT-OVRV-2KD263 Slugs of the listed favourites that are not in the cart yet. */
export function missingFromCart(rows: readonly IFavouriteRowData[], inCart: (slug: string) => boolean): string[] {
  return rows.filter((r) => !inCart(r.slug)).map((r) => r.slug);
}
