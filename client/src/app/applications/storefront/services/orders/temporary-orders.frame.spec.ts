import { temporaryQuoteOrder } from './temporary-orders';

describe('temporary orders with custom frames', () => {
  // §REQ:CRRL-CRNC-PRSN-BCS-030
  it('adds the price of the custom frames to the subtotal, with shipping under 79,00 euro', () => {
    const { quote } = temporaryQuoteOrder([], undefined, 6380);

    expect(quote.subtotalCents).toBe(6380);
    expect(quote.shippingCents).toBe(490);
    expect(quote.totalCents).toBe(6870);
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-010
  it('sums catalogue lines and custom frames, and ships free from 79,00 euro', () => {
    const { quote } = temporaryQuoteOrder([{ productSlug: 'lampada-lume', quantity: 1 } as never], undefined, 3090);

    expect(quote.subtotalCents).toBe(8900 + 3090);
    expect(quote.shippingCents).toBe(0);
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-010
  it('still refuses an empty cart', () => {
    expect(() => temporaryQuoteOrder([], undefined, 0)).toThrow();
  });
});
