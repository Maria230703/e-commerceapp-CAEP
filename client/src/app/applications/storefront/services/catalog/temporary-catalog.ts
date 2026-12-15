/*
 * TEMPORARY-CATALOG — temporary workaround, to be removed.
 *
 * The Catalog backend cannot be used yet (no database migration, backend not startable), so the six products
 * come from this local file. The data is the table supplied by the customer; a value the table marks "manca" is
 * left empty and a value marked "da confermare" is used as supplied, without the marker, and listed in the hand-over.
 *
 * To remove it: delete this file and temporary-catalog.spec.ts, delete the "client/src/assets/products" entry of
 * the <custom:assets> zone of angular.json if the photos are moved, and undo the calls marked TEMPORARY-CATALOG
 * (grep for it): each one wraps a call to the Catalog delegate.
 */
import { Product } from 'src/app/applications/storefront/models/catalog/product.dto';
import { ProductCategory } from 'src/app/applications/storefront/models/catalog/product-category.enum';

/** True while the products are read from this file instead of the Catalog service. Set to false to use the service. */
export const TEMPORARY_CATALOG_ENABLED = true;

const photos = (slug: string, count: number): string[] =>
  Array.from({ length: count }, (_, i) => `/assets/products/${slug}-${i + 1}.jpeg`);

const ORIGIN = 'Prodotto in Italia';

/** The six products, as supplied. Category of every product but the frame: "da confermare". */
export const TEMPORARY_PRODUCTS: readonly Product[] = [
  new Product({
    id: '11111111-1111-1111-1111-111111111111', slug: 'lampada-lume', name: 'Lampada Lume', category: ProductCategory.Arredo,
    priceCents: 8900, badge: 'Design', description: 'Paralume in lino e base in metallo. Luce calda e diffusa.',
    materials: 'lino, metallo, portalampada in acciaio inox',
    dimensions: 'altezza 45 cm, diametro paralume 28 cm, diametro base 16 cm',
    origin: ORIGIN, imageUrls: photos('lampada-lume', 4), sortOrder: 1,
  }),
  new Product({
    id: '22222222-2222-2222-2222-222222222222', slug: 'specchio-orbita', name: 'Specchio Orbita', category: ProductCategory.Arredo,
    priceCents: 11900, badge: 'Novità', description: 'Specchio tondo con bordo sottile in metallo.',
    materials: 'metallo, vetro, retro in truciolare', dimensions: 'diametro 100 cm',
    origin: ORIGIN, imageUrls: photos('specchio-orbita', 2), sortOrder: 2,
  }),
  new Product({
    id: '33333333-3333-3333-3333-333333333333', slug: 'portavaso-trama', name: 'Portavaso Trama', category: ProductCategory.Oggettistica,
    priceCents: 4500, badge: 'Artigianale', description: 'Intreccio in rattan naturale con fondo impermeabile.',
    materials: 'rattan naturale',
    dimensions: 'diametro esterno circa 32-36 cm, diametro interno circa 26-28 cm, altezza circa 32-35 cm',
    origin: ORIGIN, imageUrls: photos('portavaso-trama', 3), sortOrder: 3,
  }),
  new Product({
    id: '44444444-4444-4444-4444-444444444444', slug: 'vaso-duna', name: 'Vaso Duna', category: ProductCategory.Oggettistica,
    priceCents: 3400, badge: 'Naturale', description: 'Ceramica smaltata a mano con finitura opaca.',
    materials: 'ceramica smaltata',
    dimensions: 'altezza circa 28-32 cm, diametro massimo circa 20-24 cm, imboccatura circa 12-14 cm, base circa 10-12 cm',
    color: 'bianco latte e arancione', origin: ORIGIN, imageUrls: photos('vaso-duna', 2), sortOrder: 4,
  }),
  new Product({
    id: '55555555-5555-5555-5555-555555555555', slug: 'candela-vaniglia', name: 'Candela Vaniglia', category: ProductCategory.Oggettistica,
    priceCents: 2200, badge: 'Profumata', description: 'Cera vegetale in vasetto di vetro riutilizzabile.',
    materials: 'cera vegetale, vetro', dimensions: 'altezza circa 9-11 cm, diametro circa 8-9 cm, cera circa 250-300 g',
    origin: ORIGIN, imageUrls: photos('candela-vaniglia', 3), sortOrder: 5,
  }),
  new Product({
    id: '66666666-6666-6666-6666-666666666666', slug: 'cornice-atelier', name: 'Cornice Atelier', category: ProductCategory.Cornici,
    priceCents: 2900, description: 'Profilo in plastica con vetro antiriflesso.',
    materials: 'plastica, vetro antiriflesso, retro in sughero, ganci in acciaio', dimensions: '40 x 60 cm',
    origin: ORIGIN, imageUrls: photos('cornice-atelier', 2), sortOrder: 6,
  }),
];

/** A product by its slug; an unknown slug fails with a 404, like the Catalog does. */
export function temporaryProductBySlug(slug: string): Product {
  const product = TEMPORARY_PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    throw { status: 404 };
  }
  return product;
}

/** Products from the local file when the temporary catalog is on, otherwise from the given Catalog call. */
export async function temporaryOrCatalogProducts(fromCatalog: () => Promise<Product[]>): Promise<Product[]> {
  return TEMPORARY_CATALOG_ENABLED ? [...TEMPORARY_PRODUCTS] : fromCatalog();
}

/** One product from the local file when the temporary catalog is on, otherwise from the given Catalog call. */
export async function temporaryOrCatalogProduct(slug: string, fromCatalog: () => Promise<Product>): Promise<Product> {
  return TEMPORARY_CATALOG_ENABLED ? temporaryProductBySlug(slug) : fromCatalog();
}
