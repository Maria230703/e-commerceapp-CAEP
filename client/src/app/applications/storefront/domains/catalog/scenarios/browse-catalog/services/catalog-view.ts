import { ProductCategory } from 'src/app/applications/storefront/models/catalog/product-category.enum';

/** The fields of a product the Scopri page needs to filter, search and sort. */
export interface ICatalogItem {
  slug: string;
  name: string;
  description: string;
  category: ProductCategory;
  priceCents: number;
  sortOrder: number;
}

/** Category filter chosen on the Scopri page. */
export type CategoryFilter = 'all' | 'arredo' | 'oggettistica' | 'cornici';

/** Sort chosen with "Ordina per". */
export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name';

/** §REQ:CTLG-BRWS-CTLG-46UA9Y The four filter chips, in the order of the prototype. */
export const CATEGORY_FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'Tutti' },
  { value: 'arredo', label: 'Arredo' },
  { value: 'oggettistica', label: 'Oggettistica' },
  { value: 'cornici', label: 'Cornici' },
];

/** §REQ:CTLG-BRWS-CTLG-956ETM The options of "Ordina per", "In evidenza" first. */
export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'In evidenza' },
  { value: 'price-asc', label: 'Prezzo: basso - alto' },
  { value: 'price-desc', label: 'Prezzo: alto - basso' },
  { value: 'name', label: 'Nome' },
];

const CATEGORY_OF: Record<Exclude<CategoryFilter, 'all'>, ProductCategory> = {
  arredo: ProductCategory.Arredo,
  oggettistica: ProductCategory.Oggettistica,
  cornici: ProductCategory.Cornici,
};

/**
 * §REQ:CTLG-BRWS-CTLG-9X3JGH Reads the products; when the Catalog service does not answer it reports the failure
 * instead of throwing, so the page shows an error message and the retry button.
 */
export async function loadCatalog<T>(read: () => Promise<T[]>): Promise<{ items: T[]; failed: boolean }> {
  try {
    return { items: await read(), failed: false };
  } catch {
    return { items: [], failed: true };
  }
}

/**
 * §REQ:CTLG-BRWS-CTLG-8EWAEE §REQ:CTLG-BRWS-CTLG-46UA9Y §REQ:CTLG-BRWS-CTLG-956ETM §REQ:CTLG-BRWS-CTLG-8NZVCV
 * Products as the Scopri page shows them: searched by name or description, limited to the chosen category, then sorted.
 */
export function viewProducts<T extends ICatalogItem>(
  items: readonly T[],
  options: { category: CategoryFilter; sort: SortKey; search: string },
): T[] {
  const query = options.search.trim().toLowerCase();
  let shown = items.filter((i) => !query || i.name.toLowerCase().includes(query) || i.description.toLowerCase().includes(query));
  if (options.category !== 'all') {
    shown = shown.filter((i) => i.category === CATEGORY_OF[options.category as Exclude<CategoryFilter, 'all'>]);
  }
  const sorted = [...shown];
  switch (options.sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.priceCents - b.priceCents);
    case 'price-desc':
      return sorted.sort((a, b) => b.priceCents - a.priceCents);
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name, 'it'));
    default:
      return sorted.sort((a, b) => a.sortOrder - b.sortOrder);
  }
}
