/** §REQ:RTRN-RTRN-RQST-97GJWS The four steps of a return, in order. */
export const RETURN_STEPS = ["Trova l'ordine", 'Scegli gli articoli', 'Riepilogo', 'Conferma'];

/** Fields of step 1. */
export type LookupField = 'orderNumber' | 'email';

/** Messages by field. */
export type LookupErrors = Partial<Record<LookupField, string>>;

/** What the Orders service answers to a lookup. */
export interface ILookupAnswer {
  number: string;
  status: string | number;
  eligible: boolean;
  ineligibleReason?: string | null;
}

/** §REQ:RTRN-RTRN-RQST-6GUDEJ What goes in the POST body: the two values without the surrounding spaces. */
export function lookupRequest(orderNumber: string, email: string): { orderNumber: string; email: string } {
  return { orderNumber: orderNumber.trim(), email: email.trim() };
}

/** §REQ:RTRN-RTRN-RQST-6GUDEJ Text of the search button: it says the search is going while the server has not answered. */
export function searchLabel(busy: boolean): string {
  return busy ? 'Ricerca in corso…' : 'Cerca ordine';
}

/** §REQ:RTRN-RTRN-RQST-5RU7EQ §REQ:RTRN-RTRN-RQST-7TRPUE Messages shown before any search: empty fields and a malformed email. */
export function validateLookup(orderNumber: string, email: string): LookupErrors {
  const errors: LookupErrors = {};
  if (!orderNumber.trim()) {
    errors.orderNumber = "Inserisci il numero d'ordine.";
  }
  const mail = email.trim();
  if (!mail) {
    errors.email = "Inserisci l'email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
    errors.email = "Inserisci un'email valida.";
  }
  return errors;
}

/** §REQ:RTRN-RTRN-RQST-6UYDME Status of the order in Italian; the service sends the enum name or its number. */
export function statusLabel(status: string | number): string {
  return status === 'Confirmed' || status === 0 ? 'Confermato' : 'In attesa di pagamento';
}

/**
 * §REQ:RTRN-RTRN-RQST-6UYDME §REQ:RTRN-RTRN-RQST-42NKA3 What the page shows for a found order: the status line, whether
 * "Continua" is offered and, when a return cannot be requested, why.
 */
export function outcomeOf(answer: ILookupAnswer): { line: string; canContinue: boolean; message: string } {
  const line = `Ordine N° ${answer.number} · Stato: ${statusLabel(answer.status)}`;
  if (answer.eligible) {
    return { line, canContinue: true, message: '' };
  }
  const message = answer.ineligibleReason === 'unpaid'
    ? 'Questo ordine non risulta ancora pagato: non è possibile richiedere un reso.'
    : 'Il termine di 14 giorni per il reso è scaduto.';
  return { line, canContinue: false, message };
}

/**
 * §REQ:RTRN-RTRN-RQST-4BW6SC §REQ:RTRN-RTRN-RQST-7NJWSG A wrong pair (a client error) gives one generic message; a server
 * error or no answer says the server cannot be reached.
 */
export function lookupErrorMessage(error: unknown): { kind: 'not-found' | 'server'; message: string } {
  const status = (error as { status?: number } | null)?.status;
  if (typeof status === 'number' && status >= 400 && status < 500) {
    return { kind: 'not-found', message: 'Non troviamo un ordine con questi dati.' };
  }
  return { kind: 'server', message: 'Non è stato possibile contattare il server. Riprova.' };
}
