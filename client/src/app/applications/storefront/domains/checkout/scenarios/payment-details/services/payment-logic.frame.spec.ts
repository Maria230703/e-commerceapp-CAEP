import { summaryLines } from './payment-logic';

describe('payment-logic with custom frames', () => {
  // §REQ:CRRL-CRNC-PRSN-BCS-010
  it('lists a custom frame in the order summary as "Cornice su misura × quantity"', () => {
    const lines = [
      { slug: 'vaso-duna', quantity: 1 },
      { slug: 'frame:13x18:Classico:Bianco:', quantity: 2, frame: { size: '13x18', profile: 'Classico', mat: 'Bianco', unitCents: 3090 } },
    ];

    expect(summaryLines(lines, [{ slug: 'vaso-duna', name: 'Vaso Duna' }])).toEqual(['Vaso Duna × 1', 'Cornice su misura × 2']);
  });
});
