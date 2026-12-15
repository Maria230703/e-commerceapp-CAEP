import {
  DEFAULT_CONFIG,
  FRAME_MATS,
  FRAME_PROFILES,
  FRAME_SIZES,
  PHOTO_FORMAT_ERROR,
  PHOTO_SIZE_ERROR,
  framePriceCents,
  frameSummary,
  printLines,
  validatePhoto,
} from './frame-config-logic';

describe('frame-config-logic', () => {
  // §REQ:PRSN-CRNC-TMM-030
  it('starts with 13x18, Classico and Bianco at 30,90 euro', () => {
    expect(DEFAULT_CONFIG).toEqual({ size: '13x18', profile: 'Classico', mat: 'Bianco' });
    expect(framePriceCents(DEFAULT_CONFIG)).toBe(3090);
  });

  // §REQ:PRSN-CRNC-TMM-040
  it('prices each size with Classico and Bianco', () => {
    const rows: [string, number][] = [['10x15', 2690], ['13x18', 3090], ['15x20', 3590], ['30x30', 5090], ['50x70', 9090]];
    for (const [size, cents] of rows) {
      expect(framePriceCents({ size, profile: 'Classico', mat: 'Bianco' })).toBe(cents);
    }
    expect(FRAME_SIZES).toEqual(['10x15', '13x18', '15x20', '30x30', '50x70']);
  });

  // §REQ:PRSN-CRNC-TMM-050
  it('adds 2,00 euro for the Contemporaneo profile', () => {
    expect(framePriceCents({ size: '13x18', profile: 'Classico', mat: 'Bianco' })).toBe(3090);
    expect(framePriceCents({ size: '13x18', profile: 'Contemporaneo', mat: 'Bianco' })).toBe(3290);
    expect(FRAME_PROFILES).toEqual(['Classico', 'Contemporaneo']);
  });

  // §REQ:PRSN-CRNC-TMM-060
  it('takes 5,90 euro off with no mat, and prices the three mats alike', () => {
    expect(framePriceCents({ size: '13x18', profile: 'Classico', mat: 'Nessuno' })).toBe(2500);
    expect(framePriceCents({ size: '13x18', profile: 'Classico', mat: 'Bianco' })).toBe(3090);
    expect(framePriceCents({ size: '13x18', profile: 'Classico', mat: 'Verde smeraldo' })).toBe(3090);
    expect(framePriceCents({ size: '13x18', profile: 'Classico', mat: 'Rosso carminio' })).toBe(3090);
    expect(FRAME_MATS).toEqual(['Nessuno', 'Bianco', 'Verde smeraldo', 'Rosso carminio']);
  });

  // §REQ:PRSN-CRNC-TMM-070
  it('combines the choices in the price and in the summary', () => {
    const config = { size: '50x70', profile: 'Contemporaneo', mat: 'Rosso carminio' };
    expect(framePriceCents(config)).toBe(9290);
    expect(frameSummary(config)).toBe('50x70 cm, Contemporaneo, passe-partout Rosso carminio');
  });

  // §REQ:PRSN-CRNC-TMM-070
  it('says "senza passe-partout" when no mat is chosen', () => {
    expect(frameSummary({ size: '50x70', profile: 'Classico', mat: 'Nessuno' })).toBe('50x70 cm, Classico, senza passe-partout');
    expect(framePriceCents({ size: '50x70', profile: 'Classico', mat: 'Nessuno' })).toBe(8500);
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-020
  it('accepts JPG, PNG and WebP photos up to 10 MB', () => {
    for (const [name, type] of [['mare.jpg', 'image/jpeg'], ['mare.png', 'image/png'], ['mare.webp', 'image/webp']]) {
      expect(validatePhoto({ name, type, size: 1000 })).toBeNull();
    }
    expect(validatePhoto({ name: 'mare.jpg', type: 'image/jpeg', size: 10 * 1024 * 1024 })).toBeNull();
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-030
  it('refuses a file that is not a JPG, PNG or WebP image', () => {
    expect(validatePhoto({ name: 'documento.pdf', type: 'application/pdf', size: 1000 })).toBe(PHOTO_FORMAT_ERROR);
    expect(PHOTO_FORMAT_ERROR).toBe("Formato non supportato. Carica un'immagine JPG, PNG o WebP.");
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-040
  it('refuses a photo over 10 MB', () => {
    expect(validatePhoto({ name: 'panorama.jpg', type: 'image/jpeg', size: 12 * 1024 * 1024 })).toBe(PHOTO_SIZE_ERROR);
    expect(PHOTO_SIZE_ERROR).toBe('La foto supera i 10 MB. Scegline una più leggera.');
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-050
  it('shows the print as a gift and leaves the price alone', () => {
    expect(printLines('mare.jpg')).toEqual(['Stampa foto su carta fotografica: omaggio', 'Foto: mare.jpg', 'Tipo di stampa: Carta fotografica']);
    expect(framePriceCents(DEFAULT_CONFIG)).toBe(3090);
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-070
  it('has no print lines without a photo', () => {
    expect(printLines(null)).toEqual([]);
  });
});
