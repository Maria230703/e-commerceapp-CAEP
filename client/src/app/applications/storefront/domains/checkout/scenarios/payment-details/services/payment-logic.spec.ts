import {
  EUROPEAN_PHONE_PREFIXES,
  EMPTY_FORM,
  PAYMENT_METHODS,
  fieldMessage,
  firstInvalidField,
  hasEnteredData,
  needsCardFields,
  placeOrderErrorMessage,
  summaryLines,
  validateSubmission,
  IShippingForm,
} from './payment-logic';

const VALID: IShippingForm = {
  name: 'Maria', surname: 'Rossi', address: 'Via Roma 1', city: 'Milano', postalCode: '20100',
  phonePrefix: '+39', phone: '3331234567', email: 'maria@esempio.it',
};

describe('payment-logic', () => {
  // §REQ:CHCK-PYMN-DTLS-3FJT4M
  it('offers the three methods in order, none chosen at first', () => {
    expect(PAYMENT_METHODS.map((m) => m.label)).toEqual(['Carta di credito', 'PayPal', 'Bonifico bancario']);
  });

  // §REQ:CHCK-PYMN-DTLS-5HEQMR
  it('asks for card number, expiry and CVV only when the card is chosen', () => {
    expect(needsCardFields('card')).toBeTrue();
    expect(needsCardFields('paypal')).toBeFalse();
    expect(needsCardFields('bank-transfer')).toBeFalse();
    expect(needsCardFields('')).toBeFalse();
  });

  // §REQ:CHCK-PYMN-DTLS-8U9XCM
  it('starts with every field empty except the prefix "+39"', () => {
    expect(EMPTY_FORM).toEqual({ name: '', surname: '', address: '', city: '', postalCode: '', phonePrefix: '+39', phone: '', email: '' });
  });

  // §REQ:CHCK-PYMN-DTLS-2UA7HJ §REQ:CHCK-PYMN-DTLS-8U9XCM
  it('lists the European prefixes, "Italia (+39)" among them', () => {
    expect(EUROPEAN_PHONE_PREFIXES.find((p) => p.value === '+39')).toEqual({ country: 'Italia', value: '+39' });
    expect(EUROPEAN_PHONE_PREFIXES.find((p) => p.value === '+33')?.country).toBe('Francia');
  });

  // §REQ:CHCK-PYMN-DTLS-7SGGEP
  for (const [field, message] of [
    ['name', 'Inserisci il nome'],
    ['surname', 'Inserisci il cognome'],
    ['address', "Inserisci l'indirizzo"],
    ['city', 'Inserisci la città'],
    ['postalCode', 'Inserisci il CAP'],
    ['phone', 'Inserisci il numero di telefono'],
    ['email', "Inserisci l'email"],
  ] as const) {
    // §REQ:CHCK-PYMN-DTLS-7SGGEP
    it(`asks for "${field}" when it is missing`, () => {
      expect(validateSubmission({ ...VALID, [field]: '  ' }, 'bank-transfer')[field]).toBe(message);
    });
  }

  // §REQ:CHCK-PYMN-DTLS-8M7U95
  it('wants a postal code of 5 digits', () => {
    expect(validateSubmission({ ...VALID, postalCode: '123' }, 'card').postalCode).toBe('Il CAP deve avere 5 cifre');
    expect(validateSubmission({ ...VALID, postalCode: '20100' }, 'card').postalCode).toBeUndefined();
  });

  // §REQ:CHCK-PYMN-DTLS-6Q8USQ
  it('wants a valid email', () => {
    expect(validateSubmission({ ...VALID, email: 'maria.esempio.it' }, 'card').email).toBe("Inserisci un'email valida");
  });

  // §REQ:CHCK-PYMN-DTLS-6Q7RFD
  it('refuses a malformed phone number and accepts "3331234567"', () => {
    expect(validateSubmission({ ...VALID, phone: '12ab' }, 'card').phone).toBe('Inserisci un numero di telefono valido');
    expect(validateSubmission({ ...VALID, phone: '12345' }, 'card').phone).toBe('Inserisci un numero di telefono valido');
    expect(validateSubmission({ ...VALID, phone: '3331234567' }, 'card').phone).toBeUndefined();
  });

  // §REQ:CHCK-PYMN-DTLS-2UA7HJ
  it('refuses a prefix that is not in the list', () => {
    expect(validateSubmission({ ...VALID, phonePrefix: '+999' }, 'card').phonePrefix).toBe('Seleziona un prefisso internazionale valido');
    expect(validateSubmission({ ...VALID, phonePrefix: '+33' }, 'card').phonePrefix).toBeUndefined();
  });

  // §REQ:CHCK-PYMN-DTLS-6Y9Y5T §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YPH36
  it('asks to choose a payment method when none is chosen', () => {
    expect(validateSubmission(VALID, '')).toEqual({ paymentMethod: 'Scegli un metodo di pagamento' });
    expect(validateSubmission(VALID, 'paypal')).toEqual({});
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YG77J
  it('shows every message at once when nothing was entered', () => {
    expect(Object.values(validateSubmission(EMPTY_FORM, ''))).toEqual([
      'Inserisci il nome', 'Inserisci il cognome', "Inserisci l'indirizzo", 'Inserisci la città', 'Inserisci il CAP',
      'Inserisci il numero di telefono', "Inserisci l'email", 'Scegli un metodo di pagamento',
    ]);
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YG77J
  it('puts the focus on the first field to fix, "Nome" when everything is missing', () => {
    expect(firstInvalidField(validateSubmission(EMPTY_FORM, ''))).toBe('name');
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YPH36
  it('puts the focus on the payment methods when only the method is missing', () => {
    expect(firstInvalidField(validateSubmission(VALID, ''))).toBe('paymentMethod');
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YG77J
  it('has no field to focus when everything is right', () => {
    expect(firstInvalidField({})).toBeUndefined();
  });

  // §REQ:CHCK-PYMN-DTLS-8M7U95 §REQ:CHCK-PYMN-DTLS-6Q8USQ
  it('shows a message while typing only for a value that is filled in and wrong', () => {
    expect(fieldMessage('postalCode', { ...VALID, postalCode: '123' })).toBe('Il CAP deve avere 5 cifre');
    expect(fieldMessage('email', { ...VALID, email: 'maria.esempio.it' })).toBe("Inserisci un'email valida");
    expect(fieldMessage('postalCode', { ...VALID, postalCode: '' })).toBeUndefined();
    expect(fieldMessage('name', { ...VALID, name: '' })).toBeUndefined();
  });

  // §REQ:CHCK-PYMN-DTLS-6Q7RFD
  it('shows the phone message while typing and none for "3331234567"', () => {
    expect(fieldMessage('phone', { ...VALID, phone: '12ab' })).toBe('Inserisci un numero di telefono valido');
    expect(fieldMessage('phone', VALID)).toBeUndefined();
  });

  // §REQ:CHCK-PYMN-DTLS-38MER9
  it('counts entered data: a written field, a typed coupon or a chosen method, but not the default prefix', () => {
    expect(hasEnteredData(EMPTY_FORM, '', '')).toBeFalse();
    expect(hasEnteredData({ ...EMPTY_FORM, name: 'Maria' }, '', '')).toBeTrue();
    expect(hasEnteredData({ ...EMPTY_FORM, phonePrefix: '+33' }, '', '')).toBeTrue();
    expect(hasEnteredData(EMPTY_FORM, 'FirstPurchase', '')).toBeTrue();
    expect(hasEnteredData(EMPTY_FORM, '', 'card')).toBeTrue();
  });

  // §REQ:CHCK-PYMN-DTLS-3QTPN4
  it('writes the summary lines as "name × quantity", skipping a product that is not in the catalogue', () => {
    const lines = [{ slug: 'portavaso-trama', quantity: 1 }, { slug: 'vaso-duna', quantity: 2 }, { slug: 'sparito', quantity: 1 }];
    const products = [{ slug: 'portavaso-trama', name: 'Portavaso Trama' }, { slug: 'vaso-duna', name: 'Vaso Duna' }];

    expect(summaryLines(lines, products)).toEqual(['Portavaso Trama × 1', 'Vaso Duna × 2']);
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-3YU6FH
  it('shows the message of a refused order', () => {
    expect(placeOrderErrorMessage({ status: 400, error: { message: 'Codice coupon non valido' } })).toBe('Codice coupon non valido');
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-3YU6FH
  it('reads the message when the refusal body arrives as a JSON text', () => {
    expect(placeOrderErrorMessage({ status: 400, error: '{"message":"Codice coupon non valido"}' })).toBe('Codice coupon non valido');
    expect(placeOrderErrorMessage({ status: 400, error: 'not json' })).toBe("Non è stato possibile salvare l'ordine. Riprova.");
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-3YU6FH
  it('shows the first field error of a refused order', () => {
    expect(placeOrderErrorMessage({ status: 400, error: { errors: [{ field: 'email', message: "Inserisci un'email valida" }] } })).toBe("Inserisci un'email valida");
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-3YU6FH
  it('shows the generic message when the refusal has none', () => {
    expect(placeOrderErrorMessage({ status: 400, error: {} })).toBe("Non è stato possibile salvare l'ordine. Riprova.");
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-3YU6FH
  it('says the server cannot be reached when it does not answer', () => {
    expect(placeOrderErrorMessage({ status: 0 })).toBe('Non è stato possibile contattare il server. Riprova.');
    expect(placeOrderErrorMessage(new Error('boom'))).toBe('Non è stato possibile contattare il server. Riprova.');
  });
});
