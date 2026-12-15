/** Shipping data typed on the payment page. */
export interface IShippingForm {
  name: string;
  surname: string;
  address: string;
  city: string;
  postalCode: string;
  phonePrefix: string;
  phone: string;
  email: string;
}

/** A field of the page that can carry a message. */
export type PaymentField = keyof IShippingForm | 'paymentMethod';

/** Messages by field. */
export type PaymentErrors = Partial<Record<PaymentField, string>>;

/** Payment methods of the page. */
export type PaymentMethodKey = 'card' | 'paypal' | 'bank-transfer';

/** One European phone prefix: the country and its international code. */
export interface IPhonePrefix {
  country: string;
  value: string;
}

/** §REQ:CHCK-PYMN-DTLS-3FJT4M The three methods, in the order of the prototype. */
export const PAYMENT_METHODS: { value: PaymentMethodKey; label: string }[] = [
  { value: 'card', label: 'Carta di credito' },
  { value: 'paypal', label: 'PayPal' },
  { value: 'bank-transfer', label: 'Bonifico bancario' },
];

/** §REQ:CHCK-PYMN-DTLS-5HEQMR The card fields (number, expiry, CVV) appear only for the card. */
export function needsCardFields(method: PaymentMethodKey | ''): boolean {
  return method === 'card';
}

/** §REQ:CHCK-PYMN-DTLS-8U9XCM Every field empty, the prefix on Italy. */
export const EMPTY_FORM: IShippingForm = {
  name: '', surname: '', address: '', city: '', postalCode: '', phonePrefix: '+39', phone: '', email: '',
};

/** §REQ:CHCK-PYMN-DTLS-2UA7HJ European international prefixes the phone list offers. */
export const EUROPEAN_PHONE_PREFIXES: IPhonePrefix[] = [
  { country: 'Albania', value: '+355' }, { country: 'Andorra', value: '+376' }, { country: 'Armenia', value: '+374' },
  { country: 'Austria', value: '+43' }, { country: 'Azerbaigian', value: '+994' }, { country: 'Belgio', value: '+32' },
  { country: 'Bielorussia', value: '+375' }, { country: 'Bosnia ed Erzegovina', value: '+387' }, { country: 'Bulgaria', value: '+359' },
  { country: 'Cipro', value: '+357' }, { country: 'Croazia', value: '+385' }, { country: 'Danimarca', value: '+45' },
  { country: 'Estonia', value: '+372' }, { country: 'Finlandia', value: '+358' }, { country: 'Francia', value: '+33' },
  { country: 'Georgia', value: '+995' }, { country: 'Germania', value: '+49' }, { country: 'Grecia', value: '+30' },
  { country: 'Irlanda', value: '+353' }, { country: 'Islanda', value: '+354' }, { country: 'Italia', value: '+39' },
  { country: 'Kosovo', value: '+383' }, { country: 'Lettonia', value: '+371' }, { country: 'Liechtenstein', value: '+423' },
  { country: 'Lituania', value: '+370' }, { country: 'Lussemburgo', value: '+352' }, { country: 'Macedonia del Nord', value: '+389' },
  { country: 'Malta', value: '+356' }, { country: 'Moldavia', value: '+373' }, { country: 'Monaco', value: '+377' },
  { country: 'Montenegro', value: '+382' }, { country: 'Norvegia', value: '+47' }, { country: 'Paesi Bassi', value: '+31' },
  { country: 'Polonia', value: '+48' }, { country: 'Portogallo', value: '+351' }, { country: 'Regno Unito', value: '+44' },
  { country: 'Repubblica Ceca', value: '+420' }, { country: 'Romania', value: '+40' }, { country: 'Russia', value: '+7' },
  { country: 'San Marino', value: '+378' }, { country: 'Serbia', value: '+381' }, { country: 'Slovacchia', value: '+421' },
  { country: 'Slovenia', value: '+386' }, { country: 'Spagna', value: '+34' }, { country: 'Svezia', value: '+46' },
  { country: 'Svizzera', value: '+41' }, { country: 'Turchia', value: '+90' }, { country: 'Ucraina', value: '+380' },
  { country: 'Ungheria', value: '+36' },
];

/** §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YG77J Order of the fields on the page: the focus goes to the first one with a message. */
export const FIELD_ORDER: PaymentField[] = ['name', 'surname', 'address', 'city', 'postalCode', 'phone', 'email', 'paymentMethod'];

/** Message of one field, or undefined when it is right. */
function check(field: keyof IShippingForm, form: IShippingForm): string | undefined {
  const value = (form[field] ?? '').trim();
  switch (field) {
    case 'name': return value ? undefined : 'Inserisci il nome';
    case 'surname': return value ? undefined : 'Inserisci il cognome';
    case 'address': return value ? undefined : "Inserisci l'indirizzo";
    case 'city': return value ? undefined : 'Inserisci la città';
    case 'postalCode':
      return !value ? 'Inserisci il CAP' : /^\d{5}$/.test(value) ? undefined : 'Il CAP deve avere 5 cifre';
    case 'phonePrefix':
      return EUROPEAN_PHONE_PREFIXES.some((p) => p.value === form.phonePrefix) ? undefined : 'Seleziona un prefisso internazionale valido';
    case 'phone':
      return !value ? 'Inserisci il numero di telefono' : /^\d{6,15}$/.test(value.replace(/[ .()-]/g, '')) ? undefined : 'Inserisci un numero di telefono valido';
    case 'email':
      return !value ? "Inserisci l'email" : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : "Inserisci un'email valida";
  }
}

/**
 * §REQ:CHCK-PYMN-DTLS-7SGGEP §REQ:CHCK-PYMN-DTLS-8M7U95 §REQ:CHCK-PYMN-DTLS-6Q8USQ §REQ:CHCK-PYMN-DTLS-6Q7RFD §REQ:CHCK-PYMN-DTLS-6Y9Y5T
 * Every message of the page when the customer taps "Conferma ordine", in the order of the page.
 */
export function validateSubmission(form: IShippingForm, method: PaymentMethodKey | ''): PaymentErrors {
  const errors: PaymentErrors = {};
  for (const field of ['name', 'surname', 'address', 'city', 'postalCode', 'phonePrefix', 'phone', 'email'] as const) {
    const message = check(field, form);
    if (message) {
      errors[field] = message;
    }
  }
  if (!method) {
    errors.paymentMethod = 'Scegli un metodo di pagamento';
  }
  return errors;
}

/** §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YG77J §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-7YPH36 First field that carries a message, in the order of the page. */
export function firstInvalidField(errors: PaymentErrors): PaymentField | undefined {
  return FIELD_ORDER.find((f) => errors[f]) ?? (errors.phonePrefix ? 'phonePrefix' : undefined);
}

/** §REQ:CHCK-PYMN-DTLS-8M7U95 §REQ:CHCK-PYMN-DTLS-6Q8USQ §REQ:CHCK-PYMN-DTLS-6Q7RFD Message shown while typing: only for a value that is filled in and wrong. */
export function fieldMessage(field: keyof IShippingForm, form: IShippingForm): string | undefined {
  return (form[field] ?? '').trim() ? check(field, form) : undefined;
}

/** §REQ:CHCK-PYMN-DTLS-38MER9 Entered data that would be lost going back to the cart: a written field, a typed coupon or a chosen method. */
export function hasEnteredData(form: IShippingForm, couponInput: string, method: PaymentMethodKey | ''): boolean {
  const touched = (Object.keys(form) as (keyof IShippingForm)[]).some((k) => (k === 'phonePrefix' ? form[k] !== '+39' : form[k].trim() !== ''));
  return touched || couponInput.trim() !== '' || method !== '';
}

/** §REQ:CHCK-PYMN-DTLS-3QTPN4 Lines of the summary as "name × quantity"; a product that is not in the catalogue is skipped. */
export function summaryLines(lines: readonly { slug: string; quantity: number; frame?: unknown }[], products: readonly { slug: string; name: string }[]): string[] {
  return lines.flatMap((line) => {
    // §REQ:CRRL-CRNC-PRSN-BCS-010 A custom frame is listed as "Cornice su misura × quantity".
    if (line.frame) {
      return [`Cornice su misura × ${line.quantity}`];
    }
    const product = products.find((p) => p.slug === line.slug);
    return product ? [`${product.name} × ${line.quantity}`] : [];
  });
}

/**
 * §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-3YU6FH Message for an order that could not be placed: the one Orders sent, or the
 * generic one when it refused without text, or "cannot contact the server" when it did not answer.
 */
export function placeOrderErrorMessage(error: unknown): string {
  type Body = { message?: string; errors?: { message?: string }[] };
  const e = error as { status?: number; error?: Body | string } | null;
  if (!e || typeof e.status !== 'number' || e.status === 0 || e.status >= 500) {
    return 'Non è stato possibile contattare il server. Riprova.';
  }
  let body: Body | undefined;
  if (typeof e.error === 'string') {
    try {
      body = JSON.parse(e.error) as Body;
    } catch {
      body = undefined;
    }
  } else {
    body = e.error;
  }
  const text = body?.message ?? body?.errors?.find((x) => x.message)?.message;
  return text ? text : "Non è stato possibile salvare l'ordine. Riprova.";
}
