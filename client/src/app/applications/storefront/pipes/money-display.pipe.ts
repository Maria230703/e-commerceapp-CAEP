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
  transform(value: any, ...args: any[]): any {
    return value;
  }
  // </custom:implementation>
}
