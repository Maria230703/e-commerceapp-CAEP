import { OrderLineInput } from 'src/app/applications/storefront/models/orders/order-line-input.dto';
import { PaymentMethod } from 'src/app/applications/storefront/models/orders/payment-method.enum';
import { OrderStatus } from 'src/app/applications/storefront/models/orders/order-status.enum';
import { CardDetails } from 'src/app/applications/storefront/models/orders/card-details.dto';
import { ShippingAddress } from 'src/app/applications/storefront/models/orders/shipping-address.dto';
import { temporaryPlaceOrder, temporaryQuoteOrder } from './temporary-orders';

// TEMPORARY-ORDERS: delete this spec together with temporary-orders.ts when the Orders service is usable.
describe('temporary-orders', () => {
  const line = (productSlug: string, quantity = 1) => new OrderLineInput({ productSlug, quantity });
  const address = new ShippingAddress({
    name: 'Maria', surname: 'Rossi', address: 'Via Roma 1', postalCode: '20100', city: 'Milano', phonePrefix: '+39', phone: '3331234567', email: 'maria@esempio.it',
  });
  const goodCard = new CardDetails({ number: '4242 4242 4242 4242', expiry: '12/30', code: '123' });
  const failure = (fn: () => unknown): { status?: number; error?: { message?: string } } => {
    try {
      fn();
    } catch (e) {
      return e as { status?: number; error?: { message?: string } };
    }
    return {};
  };

  // §REQ:CART-OVRV-4KMT42
  it('charges 4,90 euro of shipping below 79,00 euro, with the total', () => {
    const q = temporaryQuoteOrder([line('vaso-duna')]).quote;

    expect(q.subtotalCents).toBe(3400);
    expect(q.shippingCents).toBe(490);
    expect(q.totalCents).toBe(3890);
  });

  // §REQ:CART-OVRV-4KMT42
  it('makes shipping free from 79,00 euro up, and 78,99 euro still pays it', () => {
    expect(temporaryQuoteOrder([line('lampada-lume')]).quote).toEqual(jasmine.objectContaining({ subtotalCents: 8900, shippingCents: 0, totalCents: 8900 }));
    // 3400 + 4500 = 7900: exactly 79,00 euro is free
    const exact = temporaryQuoteOrder([line('vaso-duna'), line('portavaso-trama')]).quote;
    expect(exact.subtotalCents).toBe(7900);
    expect(exact.shippingCents).toBe(0);
    // 2200 * 2 + 3400 = 7800 < 7900
    const below = temporaryQuoteOrder([line('candela-vaniglia', 2), line('vaso-duna')]).quote;
    expect(below.subtotalCents).toBe(7800);
    expect(below.shippingCents).toBe(490);
    expect(below.totalCents).toBe(8290);
  });

  // §REQ:CART-OVRV-77VZC9
  it('says how many cents are missing for free shipping, 0 once unlocked', () => {
    expect(temporaryQuoteOrder([line('vaso-duna')]).quote.freeShippingRemainingCents).toBe(4500);
    expect(temporaryQuoteOrder([line('lampada-lume')]).quote.freeShippingRemainingCents).toBe(0);
  });

  // §REQ:CART-OVRV-4KMT42
  it('multiplies the price by the quantity and takes prices only from the local catalogue', () => {
    expect(temporaryQuoteOrder([line('vaso-duna', 3)]).quote.subtotalCents).toBe(10200);
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-4XAT2D
  it('takes 10 percent off the subtotal, not off shipping, with the coupon FirstPurchase above 50,00 euro', () => {
    const q = temporaryQuoteOrder([line('lampada-lume')], 'FirstPurchase').quote;

    expect(q.couponApplied).toBeTrue();
    expect(q.discountCents).toBe(890);
    expect(q.shippingCents).toBe(0);
    expect(q.totalCents).toBe(8010);
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SMMR-4XAT2D
  it('refuses the coupon at 50,00 euro or less and an unknown code', () => {
    const low = temporaryQuoteOrder([line('portavaso-trama')], 'FirstPurchase').quote;
    expect(low.couponApplied).toBeFalse();
    expect(low.couponMessage).toBe('Il coupon è disponibile per acquisti superiori a 50,00 €');
    expect(low.discountCents).toBe(0);

    const unknown = temporaryQuoteOrder([line('lampada-lume')], 'SCONTO20').quote;
    expect(unknown.couponApplied).toBeFalse();
    expect(unknown.couponMessage).toBe('Codice coupon non valido');
    expect(temporaryQuoteOrder([line('lampada-lume')], 'firstpurchase').quote.couponApplied).toBeTrue();
  });

  // §REQ:CART-OVRV-4KMT42
  it('refuses an empty cart and an unknown product or quantity out of range like the service does', () => {
    expect(failure(() => temporaryQuoteOrder([]))).toEqual(jasmine.objectContaining({ status: 400, error: { message: 'Il carrello è vuoto' } }));
    for (const bad of [line('divano-che-non-esiste'), line('vaso-duna', 0), line('vaso-duna', 101), line('vaso-duna', -2)]) {
      expect(failure(() => temporaryQuoteOrder([bad]))).toEqual(jasmine.objectContaining({ status: 400, error: { message: 'Articolo non valido' } }));
    }
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-3YU6FH
  it('confirms a card order with an order number like ORD-20261203-1A2B3C4D and the total', () => {
    const c = temporaryPlaceOrder([line('vaso-duna')], address, PaymentMethod.Card, undefined, goodCard).confirmation;

    expect(c.number).toMatch(/^ORD-\d{8}-[0-9A-F]{8}$/);
    expect(c.status).toBe(OrderStatus.Confirmed);
    expect(c.paymentMethod).toBe(PaymentMethod.Card);
    expect(c.totalCents).toBe(3890);
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-3YU6FH
  it('leaves a bank transfer awaiting payment, with the test IBAN and a reference with the order number', () => {
    const c = temporaryPlaceOrder([line('vaso-duna')], address, PaymentMethod.BankTransfer).confirmation;

    expect(c.status).toBe(OrderStatus.AwaitingPayment);
    expect(c.bankTransferIban).toBe('IT00 X000 0000 0000 0000 0000 000');
    expect(c.bankTransferReference).toContain(c.number);
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YG77J
  it('refuses every card but the test card, with the refusal message and no order', () => {
    for (const number of ['4000 0000 0000 0002', '5555 5555 5555 4444']) {
      const e = failure(() => temporaryPlaceOrder([line('vaso-duna')], address, PaymentMethod.Card, undefined, new CardDetails({ number, expiry: '12/30', code: '123' })));
      expect(e.status).toBe(400);
      expect(e.error?.message).toBe("Pagamento rifiutato. Prova con un'altra carta.");
    }
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YG77J
  it('stores the discount of a valid coupon in the total and refuses an invalid coupon with no order', () => {
    const c = temporaryPlaceOrder([line('lampada-lume')], address, PaymentMethod.BankTransfer, 'FirstPurchase').confirmation;
    expect(c.totalCents).toBe(8010);

    const e = failure(() => temporaryPlaceOrder([line('lampada-lume')], address, PaymentMethod.BankTransfer, 'SCONTO20'));
    expect(e.status).toBe(400);
    expect(e.error?.message).toBe('Codice coupon non valido');
  });
});
