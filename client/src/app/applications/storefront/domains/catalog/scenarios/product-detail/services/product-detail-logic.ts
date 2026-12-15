/** One row of the product information: its label in bold and its value in muted text. */
export interface IInfoRow {
  label: string;
  value: string;
}

/** What the information rows need of a product. */
export interface IProductInfoSource {
  description: string;
  materials: string;
  dimensions: string;
  color?: string | null;
  origin: string;
}

/**
 * §REQ:CTLG-PRDC-DTL-69R8ZY §REQ:CTLG-PRDC-DTL-9GYCWP The rows Descrizione, Materiali, Dimensioni, Colore (only when the
 * product has a colour) and Provenienza, in this order.
 */
export function productInfoRows(product: IProductInfoSource): IInfoRow[] {
  const rows: IInfoRow[] = [
    { label: 'Descrizione:', value: product.description },
    { label: 'Materiali:', value: product.materials },
    { label: 'Dimensioni:', value: product.dimensions },
  ];
  if (product.color) {
    rows.push({ label: 'Colore:', value: product.color });
  }
  rows.push({ label: 'Provenienza:', value: product.origin });
  return rows;
}

/**
 * §REQ:CTLG-PRDC-DTL-3TS3YU §REQ:CTLG-PRDC-DTL-6ARR7K §REQ:CTLG-PRDC-DTL-7Q8ZWM §REQ:CTLG-PRDC-DTL-9RHQCA
 * Index of the photo after an arrow: forward or backward, wrapping at both ends.
 */
export function galleryStep(index: number, count: number, direction: 1 | -1): number {
  if (count <= 1) {
    return 0;
  }
  return (index + direction + count) % count;
}

/**
 * §REQ:CTLG-PRDC-DTL-4GKM3W A client error from the Catalog means the product does not exist; anything else
 * (no answer, server error) is a failure to load.
 */
export function productLoadFailure(error: unknown): 'not-found' | 'error' {
  const status = (error as { status?: number } | null)?.status;
  return typeof status === 'number' && status >= 400 && status < 500 ? 'not-found' : 'error';
}
