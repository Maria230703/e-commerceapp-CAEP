import { LANGUAGE_CODES, LANGUAGE_MENU, LANGUAGE_NAMES, isLanguage, translate } from './translator';

describe('translator', () => {
  // §REQ:LNGG-STT-8DN3DY
  it('translates the fixed texts of the pages, with the examples of the requirement', () => {
    const rows: [string, string, string][] = [
      ['Torna al catalogo', 'Back to catalog', 'Volver al catálogo'],
      ['Aggiungi', 'Add', 'Añadir'],
      ['Aggiunto', 'Added', 'Añadido'],
      ['Descrizione', 'Description', 'Descripción'],
      ['Provenienza', 'Origin', 'Procedencia'],
      ['Reso gratuito entro 14 giorni', 'Free returns within 14 days', 'Devolución gratuita en 14 días'],
      ['Primo acquisto: -10% con', 'First purchase: -10% with', 'Primera compra: -10% con'],
      ['Copia codice', 'Copy code', 'Copiar código'],
      ['Compra il look', 'Shop the look', 'Compra el look'],
      ['Passa alla modalità notte', 'Switch to night mode', 'Cambiar al modo noche'],
    ];
    for (const [ita, eng, esp] of rows) {
      expect(translate(ita, 'eng')).toBe(eng);
      expect(translate(ita, 'esp')).toBe(esp);
      expect(translate(ita, 'ita')).toBe(ita);
    }
  });

  // §REQ:LNGG-STT-4GTG63
  it('translates the descriptions, materials and colour the Catalog sends, keyed by the Italian text', () => {
    expect(translate('Cera vegetale in vasetto di vetro riutilizzabile.', 'eng')).toBe('Vegetable wax in a reusable glass jar.');
    expect(translate('Cera vegetale in vasetto di vetro riutilizzabile.', 'esp')).toBe('Cera vegetal en un tarro de vidrio reutilizable.');
    expect(translate('Paralume in lino e base in metallo. Luce calda e diffusa.', 'eng')).toBe('Linen lampshade and metal base. Warm, diffused light.');
    expect(translate('Paralume in lino e base in metallo. Luce calda e diffusa.', 'esp')).toBe('Pantalla de lino y base de metal. Luz cálida y difusa.');
    expect(translate('bianco latte e arancione', 'eng')).toBe('milk white and orange');
    expect(translate('bianco latte e arancione', 'esp')).toBe('blanco leche y naranja');
  });

  // §REQ:LNGG-STT-4GTG63
  it('leaves product names, the coupon code, Made in Italy, numbers and amounts unchanged', () => {
    for (const keep of ['Candela Vaniglia', 'Vaso Duna', 'Lampada Lume', 'FirstPurchase', 'Made in Italy', '22,00 €', '119,00 €', '1']) {
      expect(translate(keep, 'eng')).toBe(keep);
      expect(translate(keep, 'esp')).toBe(keep);
    }
  });

  // §REQ:LNGG-STT-3QZFSC
  it('shows a text without a translation as received, in Italian, and breaks nothing', () => {
    const unknown = 'Una descrizione nuova che il dizionario non conosce.';
    expect(translate(unknown, 'eng')).toBe(unknown);
    expect(translate(unknown, 'esp')).toBe(unknown);
    expect(translate('', 'eng')).toBe('');
  });

  // §REQ:LNGG-STT-84QFZY
  it('keeps the spaces around a text, as they appear in the page', () => {
    expect(translate('  Aggiungi\n ', 'eng')).toBe('  Add\n ');
  });

  // §REQ:LNGG-STT-8DN3DY
  it('translates the sentences that carry a name or an amount, keeping that part as it is', () => {
    expect(translate('Ti mancano 45,00 € per la spedizione gratuita', 'eng')).toBe('You are 45,00 € away from free shipping');
    expect(translate('Ti mancano 45,00 € per la spedizione gratuita', 'esp')).toBe('Te faltan 45,00 € para el envío gratuito');
    expect(translate('Aggiungi: Vaso Duna', 'eng')).toBe('Add: Vaso Duna');
    expect(translate('Aggiunto: Vaso Duna', 'esp')).toBe('Añadido: Vaso Duna');
    expect(translate('Foto 2 di 4', 'eng')).toBe('Photo 2 of 4');
  });

  // §REQ:LYT-LNGG-SWTC-9PJUER
  it('has the code of each language for the button', () => {
    expect(LANGUAGE_CODES).toEqual({ ita: 'ITA', eng: 'ENG', esp: 'ESP' });
  });

  // §REQ:LYT-LNGG-SWTC-2Y7N9Z
  it('names the two other languages in the current one, in this order, never the current one', () => {
    expect(LANGUAGE_MENU.ita.map((l) => LANGUAGE_NAMES.ita[l])).toEqual(['Inglese', 'Spagnolo']);
    expect(LANGUAGE_MENU.eng.map((l) => LANGUAGE_NAMES.eng[l])).toEqual(['Italian', 'Spanish']);
    expect(LANGUAGE_MENU.esp.map((l) => LANGUAGE_NAMES.esp[l])).toEqual(['Italiano', 'Inglés']);
    expect(LANGUAGE_MENU.ita).not.toContain('ita');
    expect(LANGUAGE_MENU.eng).not.toContain('eng');
    expect(LANGUAGE_MENU.esp).not.toContain('esp');
  });

  // §REQ:LNGG-STT-597NRA
  it('accepts only ita, eng and esp as a language', () => {
    expect(isLanguage('ita')).toBeTrue();
    expect(isLanguage('eng')).toBeTrue();
    expect(isLanguage('esp')).toBeTrue();
    for (const bad of ['it', 'ENG', 'fra', '', null, undefined, 3]) {
      expect(isLanguage(bad)).toBeFalse();
    }
  });
});
