import { RETURN_STEPS, lookupErrorMessage, lookupRequest, outcomeOf, searchLabel, statusLabel, validateLookup } from './return-lookup-logic';

describe('return-lookup-logic', () => {
  // §REQ:RTRN-RTRN-RQST-6GUDEJ
  it('sends the number and the email without the surrounding spaces', () => {
    expect(lookupRequest('  ORD-1 ', ' a@b.it  ')).toEqual({ orderNumber: 'ORD-1', email: 'a@b.it' });
  });

  // §REQ:RTRN-RTRN-RQST-6GUDEJ
  it('says "Ricerca in corso…" on the button only while the search is going', () => {
    expect(searchLabel(true)).toBe('Ricerca in corso…');
    expect(searchLabel(false)).toBe('Cerca ordine');
  });

  // §REQ:RTRN-RTRN-RQST-97GJWS
  it('names the four steps of the return', () => {
    expect(RETURN_STEPS).toEqual(["Trova l'ordine", 'Scegli gli articoli', 'Riepilogo', 'Conferma']);
  });

  // §REQ:RTRN-RTRN-RQST-5RU7EQ
  it('asks for the order number when it is empty or only spaces', () => {
    expect(validateLookup('', 'a@b.it').orderNumber).toBe("Inserisci il numero d'ordine.");
    expect(validateLookup('   ', 'a@b.it').orderNumber).toBe("Inserisci il numero d'ordine.");
  });

  // §REQ:RTRN-RTRN-RQST-5RU7EQ
  it('asks for the email when it is empty or only spaces', () => {
    expect(validateLookup('ORD-1', '').email).toBe("Inserisci l'email.");
    expect(validateLookup('ORD-1', '  ').email).toBe("Inserisci l'email.");
  });

  // §REQ:RTRN-RTRN-RQST-7TRPUE
  it('refuses a malformed email', () => {
    expect(validateLookup('ORD-1', 'mario.rossi').email).toBe("Inserisci un'email valida.");
  });

  // §REQ:RTRN-RTRN-RQST-5RU7EQ
  it('finds nothing wrong with a number and a valid email', () => {
    expect(validateLookup('ORD-1', 'mario@rossi.it')).toEqual({});
  });

  // §REQ:RTRN-RTRN-RQST-5RU7EQ
  it('shows both messages when both fields are empty', () => {
    expect(Object.keys(validateLookup('', ''))).toEqual(['orderNumber', 'email']);
  });

  // §REQ:RTRN-RTRN-RQST-6UYDME
  it('writes the status in Italian', () => {
    expect(statusLabel('Confirmed')).toBe('Confermato');
    expect(statusLabel('AwaitingPayment')).toBe('In attesa di pagamento');
    expect(statusLabel(0)).toBe('Confermato');
    expect(statusLabel(1)).toBe('In attesa di pagamento');
  });

  // §REQ:RTRN-RTRN-RQST-6UYDME
  it('lets the customer continue when a return can be requested', () => {
    expect(outcomeOf({ number: 'ORD-1', status: 'Confirmed', eligible: true })).toEqual({
      line: 'Ordine N° ORD-1 · Stato: Confermato', canContinue: true, message: '',
    });
  });

  // §REQ:RTRN-RTRN-RQST-42NKA3
  it('says the term is over and stops there', () => {
    expect(outcomeOf({ number: 'ORD-20261101-AB12CD34', status: 'Confirmed', eligible: false, ineligibleReason: 'expired' })).toEqual({
      line: 'Ordine N° ORD-20261101-AB12CD34 · Stato: Confermato', canContinue: false, message: 'Il termine di 14 giorni per il reso è scaduto.',
    });
  });

  // §REQ:RTRN-RTRN-RQST-42NKA3
  it('says the order is not paid yet and stops there', () => {
    expect(outcomeOf({ number: 'ORD-20261208-EF56GH78', status: 'AwaitingPayment', eligible: false, ineligibleReason: 'unpaid' })).toEqual({
      line: 'Ordine N° ORD-20261208-EF56GH78 · Stato: In attesa di pagamento', canContinue: false,
      message: 'Questo ordine non risulta ancora pagato: non è possibile richiedere un reso.',
    });
  });

  // §REQ:RTRN-RTRN-RQST-4BW6SC
  it('gives one generic message for a wrong number or email', () => {
    expect(lookupErrorMessage({ status: 404 })).toEqual({ kind: 'not-found', message: 'Non troviamo un ordine con questi dati.' });
    expect(lookupErrorMessage({ status: 400 })).toEqual({ kind: 'not-found', message: 'Non troviamo un ordine con questi dati.' });
  });

  // §REQ:RTRN-RTRN-RQST-7NJWSG
  it('says the server cannot be reached when it fails or does not answer', () => {
    const server = { kind: 'server' as const, message: 'Non è stato possibile contattare il server. Riprova.' };
    expect(lookupErrorMessage({ status: 0 })).toEqual(server);
    expect(lookupErrorMessage({ status: 500 })).toEqual(server);
    expect(lookupErrorMessage(new Error('boom'))).toEqual(server);
  });
});
