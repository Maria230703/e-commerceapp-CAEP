import { galleryStep, productInfoRows, productLoadFailure } from './product-detail-logic';

const candela = {
  description: 'Cera vegetale in vasetto di vetro riutilizzabile.',
  materials: 'cera vegetale, vasetto in vetro',
  dimensions: 'altezza 10 cm, diametro 8,5 cm, peso della cera 275 g',
  color: undefined as string | undefined,
  origin: 'Made in Italy',
};

describe('product-detail-logic', () => {
  // §REQ:CTLG-PRDC-DTL-69R8ZY
  it('lists Descrizione, Materiali, Dimensioni and Provenienza in this order', () => {
    expect(productInfoRows(candela)).toEqual([
      { label: 'Descrizione:', value: 'Cera vegetale in vasetto di vetro riutilizzabile.' },
      { label: 'Materiali:', value: 'cera vegetale, vasetto in vetro' },
      { label: 'Dimensioni:', value: 'altezza 10 cm, diametro 8,5 cm, peso della cera 275 g' },
      { label: 'Provenienza:', value: 'Made in Italy' },
    ]);
  });

  // §REQ:CTLG-PRDC-DTL-9GYCWP
  it('adds the Colore row between Dimensioni and Provenienza only when the product has a colour', () => {
    const labels = productInfoRows({ ...candela, color: 'bianco latte e arancione' }).map((r) => r.label);
    expect(labels).toEqual(['Descrizione:', 'Materiali:', 'Dimensioni:', 'Colore:', 'Provenienza:']);
    expect(productInfoRows({ ...candela, color: '' }).some((r) => r.label === 'Colore:')).toBeFalse();
    expect(productInfoRows(candela).some((r) => r.label === 'Colore:')).toBeFalse();
  });

  // §REQ:CTLG-PRDC-DTL-3TS3YU
  it('goes back from the first photo to the last', () => {
    expect(galleryStep(0, 4, -1)).toBe(3);
    expect(galleryStep(0, 2, -1)).toBe(1);
    expect(galleryStep(0, 3, -1)).toBe(2);
  });

  // §REQ:CTLG-PRDC-DTL-6ARR7K
  it('moves to the next photo', () => {
    expect(galleryStep(0, 4, 1)).toBe(1);
    expect(galleryStep(1, 4, 1)).toBe(2);
    expect(galleryStep(1, 3, 1)).toBe(2);
  });

  // §REQ:CTLG-PRDC-DTL-7Q8ZWM
  it('wraps from the last photo to the first', () => {
    expect(galleryStep(3, 4, 1)).toBe(0);
    expect(galleryStep(1, 2, 1)).toBe(0);
  });

  // §REQ:CTLG-PRDC-DTL-9RHQCA
  it('moves back to the previous photo', () => {
    expect(galleryStep(1, 4, -1)).toBe(0);
  });

  // §REQ:CTLG-PRDC-DTL-4ABQNA
  it('stays on the first photo when there is nothing to move to', () => {
    expect(galleryStep(0, 1, 1)).toBe(0);
    expect(galleryStep(0, 0, -1)).toBe(0);
  });

  // §REQ:CTLG-PRDC-DTL-4GKM3W
  it('tells an unknown product (client error) from a failing Catalog', () => {
    expect(productLoadFailure({ status: 404 })).toBe('not-found');
    expect(productLoadFailure({ status: 400 })).toBe('not-found');
    expect(productLoadFailure({ status: 500 })).toBe('error');
    expect(productLoadFailure({ status: 0 })).toBe('error');
    expect(productLoadFailure(null)).toBe('error');
  });
});
