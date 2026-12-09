/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/pipes/pipe.ejs */
// @c4-id: cef0354c-df22-1d73-525c-997ad43614df (view-transformer)
// <custom:imports>
import { Pipe, PipeTransform } from '@angular/core';
// </custom:imports>
// <custom:models>
// </custom:models>
@Pipe({
  name: 'moneyDisplay',
  pure: true
})
/**
 * Formats euro cents as Italian currency (34,00 euro), pure.
 */
export class MoneyDisplayPipe implements PipeTransform {
  // <custom:implementation>
  private static readonly format = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });

  /** §REQ:MNY-DSPL-2YYSSE Euro cents to Italian currency, e.g. 3400 gives "34,00 €". */
  transform(value: any, ...args: any[]): any {
    const cents = Number(value);
    return Number.isFinite(cents) ? MoneyDisplayPipe.format.format(cents / 100) : '';
  }
  // </custom:implementation>
}
