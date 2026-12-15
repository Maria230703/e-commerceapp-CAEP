import { OrderLineInput } from 'src/app/applications/storefront/models/orders/order-line-input.dto';
import { ICartLine } from 'src/app/applications/storefront/services/cart.service';

/**
 * §REQ:CRRL-CRNC-PRSN-BCS-010 Order lines of the cart for the Orders service: the catalogue products only.
 * A custom frame is not a catalogue product, so it is priced apart (customFramesCents) until the Orders service accepts custom lines.
 */
export function catalogueOrderLines(lines: readonly ICartLine[]): OrderLineInput[] {
  return lines.filter((l) => !l.frame).map((l) => new OrderLineInput({ productSlug: l.slug, quantity: l.quantity }));
}

/** §REQ:CRRL-CRNC-PRSN-BCS-030 Euro cents of the custom frames in the cart: the price shown by the configurator times the pieces. */
export function customFramesCents(lines: readonly ICartLine[]): number {
  return lines.reduce((sum, l) => sum + (l.frame ? l.frame.unitCents * l.quantity : 0), 0);
}
