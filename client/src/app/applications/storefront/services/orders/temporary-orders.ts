/*
 * TEMPORARY-ORDERS — temporary workaround, to be removed.
 *
 * The Orders service does not answer, so the cart quote and the order submission are simulated here, in the browser,
 * with the rules already written in the requirements (order-rules): shipping 4,90 euro below 79,00 euro and free from
 * 79,00 euro up, the single coupon FirstPurchase (10 percent off the subtotal, only above 50,00 euro), and the simulated
 * card, which approves only 4242 4242 4242 4242. Prices come from the temporary catalogue (temporary-catalog.ts).
 * Nothing is stored: a placed order exists only in the confirmation page that follows.
 *
 * To remove it: delete this file and temporary-orders.spec.ts and undo the calls marked TEMPORARY-ORDERS (grep for it):
 * each one wraps a call to the Orders delegate. Setting TEMPORARY_ORDERS_ENABLED to false uses the service again.
 */
import { CardDetails } from 'src/app/applications/storefront/models/orders/card-details.dto';
import { OrderConfirmation } from 'src/app/applications/storefront/models/orders/order-confirmation.dto';
import { OrderLineInput } from 'src/app/applications/storefront/models/orders/order-line-input.dto';
import { OrderStatus } from 'src/app/applications/storefront/models/orders/order-status.enum';
import { PaymentMethod } from 'src/app/applications/storefront/models/orders/payment-method.enum';
import { Quote } from 'src/app/applications/storefront/models/orders/quote.dto';
import { ShippingAddress } from 'src/app/applications/storefront/models/orders/shipping-address.dto';
import { IPlaceOrderResponse } from 'src/app/applications/storefront/models/orders/place-order.envelope';
import { IQuoteOrderResponse } from 'src/app/applications/storefront/models/orders/quote-order.envelope';
import { TEMPORARY_PRODUCTS } from 'src/app/applications/storefront/services/catalog/temporary-catalog';

/** True while quotes and orders are simulated in the browser instead of asking the Orders service. */
export const TEMPORARY_ORDERS_ENABLED = true;

const SHIPPING_CENTS = 490;
const FREE_SHIPPING_FROM_CENTS = 7900;
const COUPON_CODE = 'firstpurchase';
const COUPON_PERCENT = 10;
const COUPON_ABOVE_CENTS = 5000;
const TEST_IBAN = 'IT00 X000 0000 0000 0000 0000 000';
const TEST_CARD = '4242424242424242';

/** An error shaped like the HTTP error the client gets from the service: 400 with a message. */
function refused(message: string): { status: number; error: { message: string } } {
  return { status: 400, error: { message } };
}

/**
 * Subtotal of the catalogue lines plus the custom frames (customCents, priced by the configurator: the Orders contract has no
 * custom line yet, so the real service would ignore them).
 */
function subtotalOf(lines: OrderLineInput[], customCents: number): number {
  if ((!lines || lines.length === 0) && customCents <= 0) {
    throw refused('Il carrello è vuoto');
  }
  return (lines ?? []).reduce((sum, line) => {
    const product = TEMPORARY_PRODUCTS.find((p) => p.slug === line.productSlug);
    if (!product || !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 100) {
      throw refused('Articolo non valido');
    }
    return sum + product.priceCents * line.quantity;
  }, customCents);
}

/** Prices a cart: subtotal, shipping, coupon discount and total, in euro cents. */
export function temporaryQuoteOrder(lines: OrderLineInput[], couponCode?: string, customCents = 0): IQuoteOrderResponse {
  const subtotalCents = subtotalOf(lines, customCents);
  const shippingCents = subtotalCents >= FREE_SHIPPING_FROM_CENTS ? 0 : SHIPPING_CENTS;
  const code = (couponCode ?? '').trim();
  let discountCents = 0;
  let couponApplied = false;
  let couponMessage: string | undefined;
  if (code) {
    if (code.toLowerCase() !== COUPON_CODE) {
      couponMessage = 'Codice coupon non valido';
    } else if (subtotalCents <= COUPON_ABOVE_CENTS) {
      couponMessage = 'Il coupon è disponibile per acquisti superiori a 50,00 €';
    } else {
      couponApplied = true;
      discountCents = Math.round((subtotalCents * COUPON_PERCENT) / 100);
    }
  }
  return {
    quote: new Quote({
      subtotalCents,
      shippingCents,
      discountCents,
      totalCents: subtotalCents + shippingCents - discountCents,
      freeShippingRemainingCents: Math.max(0, FREE_SHIPPING_FROM_CENTS - subtotalCents),
      couponApplied,
      couponMessage,
    }),
  };
}

function orderNumber(): string {
  const now = new Date();
  const day = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  return `ORD-${day}-${Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

/** "Places" an order: validates like the service, authorises the simulated card and returns the confirmation. Stores nothing. */
export function temporaryPlaceOrder(
  lines: OrderLineInput[],
  _address: ShippingAddress,
  paymentMethod: PaymentMethod,
  couponCode?: string,
  card?: CardDetails,
  customCents = 0,
): IPlaceOrderResponse {
  const quote = temporaryQuoteOrder(lines, couponCode, customCents).quote;
  if ((couponCode ?? '').trim() && !quote.couponApplied) {
    throw refused(quote.couponMessage ?? 'Codice coupon non valido');
  }
  if (paymentMethod === PaymentMethod.Card && (card?.number ?? '').replace(/\s/g, '') !== TEST_CARD) {
    throw refused("Pagamento rifiutato. Prova con un'altra carta.");
  }
  const number = orderNumber();
  const awaiting = paymentMethod === PaymentMethod.BankTransfer;
  return {
    confirmation: new OrderConfirmation({
      number,
      status: awaiting ? OrderStatus.AwaitingPayment : OrderStatus.Confirmed,
      paymentMethod,
      totalCents: quote.totalCents,
      bankTransferIban: awaiting ? TEST_IBAN : undefined,
      bankTransferReference: awaiting ? `Ordine ${number}` : undefined,
    }),
  };
}

/** The quote from the local rules when the temporary orders are on, otherwise from the given Orders call. */
export async function temporaryOrServiceQuote(
  lines: OrderLineInput[],
  couponCode: string | undefined,
  fromService: () => Promise<IQuoteOrderResponse>,
  customCents = 0,
): Promise<IQuoteOrderResponse> {
  return TEMPORARY_ORDERS_ENABLED ? temporaryQuoteOrder(lines, couponCode, customCents) : fromService();
}

/** The confirmation from the local rules when the temporary orders are on, otherwise from the given Orders call. */
export async function temporaryOrServicePlaceOrder(
  lines: OrderLineInput[],
  address: ShippingAddress,
  paymentMethod: PaymentMethod,
  couponCode: string | undefined,
  card: CardDetails | undefined,
  fromService: () => Promise<IPlaceOrderResponse>,
  customCents = 0,
): Promise<IPlaceOrderResponse> {
  return TEMPORARY_ORDERS_ENABLED ? temporaryPlaceOrder(lines, address, paymentMethod, couponCode, card, customCents) : fromService();
}
