import { ICartLine } from 'src/app/applications/storefront/services/cart.service';
import { frameSummary, printLines } from '../../../../catalog/scenarios/frame-configurator/services/frame-config-logic';
import { ICartLineView } from '../components/cart-summary/cart-summary.component';

/** §REQ:CRRL-CRNC-PRSN-BCS-010 Name of a custom frame line. */
export const FRAME_LINE_NAME = 'Cornice su misura';

/**
 * §REQ:CRRL-CRNC-PRSN-BCS-010 §REQ:CRRL-CRNC-PRSN-BCS-020 Cart line of a custom frame as the page shows it: the name, the summary
 * of the choices, the print of the photo when there is one, and the price the configurator showed.
 */
export function frameLineView(line: ICartLine): ICartLineView {
  const frame = line.frame!;
  // The photo name appears once, on the "Foto:" line; the print type line is not repeated in the cart.
  const print = printLines(frame.photoName ?? null).filter((l) => !l.startsWith('Foto:') && !l.startsWith('Tipo di stampa'));
  return {
    slug: line.slug,
    name: FRAME_LINE_NAME,
    imageUrl: frame.photoDataUrl ?? '',
    unitCents: frame.unitCents,
    quantity: line.quantity,
    isFavourite: false,
    isCustom: true,
    details: [frameSummary(frame), ...print],
  };
}
