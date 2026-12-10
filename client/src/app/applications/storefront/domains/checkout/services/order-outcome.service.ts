/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/services/application-service.ejs */
// @c4-id: 56ffd8d1-a4f5-abf2-ab1e-df544aa1d0d2 (application-service)
// <custom:imports>
import { Injectable, signal } from '@angular/core';
// </custom:imports>
// <custom:models>
/** Result of a placed order: number, status, method, amount, bank-transfer instructions. No card or personal data. */
export interface IOrderOutcome {
  number: string;
  status: 'Confirmed' | 'AwaitingPayment';
  method: 'card' | 'paypal' | 'bank-transfer';
  totalCents: number;
  iban?: string;
  reference?: string;
}
// </custom:models>
@Injectable({ providedIn: 'root' })
/**
 * Hands the outcome of a placed order (number, status, amount, bank-transfer instructions) from the payment page to the order confirmation page; held in memory only, never card or personal data.
 */
// <custom:className>
export class OrderOutcomeService {
  // </custom:className>
  // <custom:implementation>
  private readonly outcomeSignal = signal<IOrderOutcome | null>(null);

  /** §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-8CKZBH Last placed order, null before any; held in memory only. */
  public readonly outcome = this.outcomeSignal.asReadonly();

  /** §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-8CKZBH Keeps the result for the order outcome page. */
  public set(outcome: IOrderOutcome): void {
    this.outcomeSignal.set(outcome);
  }
  // </custom:implementation>
}
