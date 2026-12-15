// §REQ:PRSN-CRNC-TMM-030 Pure rules of the frame configurator: choices, prices, summary and photo checks.

export interface FrameConfig {
  size: string;
  profile: string;
  mat: string;
}

export const FRAME_SIZES = ['10x15', '13x18', '15x20', '30x30', '50x70'];
export const FRAME_PROFILES = ['Classico', 'Contemporaneo'];
export const FRAME_MATS = ['Nessuno', 'Bianco', 'Verde smeraldo', 'Rosso carminio'];

/** §REQ:PRSN-CRNC-TMM-030 First selection: 13x18, Classico, Bianco. */
export const DEFAULT_CONFIG: FrameConfig = { size: '13x18', profile: 'Classico', mat: 'Bianco' };

// §REQ:PRSN-CRNC-TMM-040 Price in cents of each size, with Classico and a mat.
const SIZE_PRICE_CENTS: Record<string, number> = { '10x15': 2690, '13x18': 3090, '15x20': 3590, '30x30': 5090, '50x70': 9090 };
// §REQ:PRSN-CRNC-TMM-050 The Contemporaneo profile costs 2,00 euro more.
const CONTEMPORARY_EXTRA_CENTS = 200;
// §REQ:PRSN-CRNC-TMM-060 No mat takes 5,90 euro off; the three mats cost the same.
const NO_MAT_DISCOUNT_CENTS = 590;

/** §REQ:PRSN-CRNC-TMM-070 Price of the chosen combination, in cents. The print on photographic paper is a gift. */
export function framePriceCents(config: FrameConfig): number {
  let cents = SIZE_PRICE_CENTS[config.size] ?? 0;
  if (config.profile === 'Contemporaneo') cents += CONTEMPORARY_EXTRA_CENTS;
  if (config.mat === 'Nessuno') cents -= NO_MAT_DISCOUNT_CENTS;
  return cents;
}

/** §REQ:PRSN-CRNC-TMM-070 "50x70 cm, Contemporaneo, passe-partout Rosso carminio" or "…, senza passe-partout". */
export function frameSummary(config: FrameConfig): string {
  const mat = config.mat === 'Nessuno' ? 'senza passe-partout' : `passe-partout ${config.mat}`;
  return `${config.size} cm, ${config.profile}, ${mat}`;
}

// §REQ:STMP-DLL-PRPR-FOTO-JUL-030 / -040 Messages of the two refusals.
export const PHOTO_FORMAT_ERROR = "Formato non supportato. Carica un'immagine JPG, PNG o WebP.";
export const PHOTO_SIZE_ERROR = 'La foto supera i 10 MB. Scegline una più leggera.';

export const PHOTO_MAX_BYTES = 10 * 1024 * 1024;
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

/** §REQ:STMP-DLL-PRPR-FOTO-JUL-020 JPG, PNG or WebP up to 10 MB; returns the error message, or null when the file is fine. */
export function validatePhoto(file: { name: string; type: string; size: number }): string | null {
  if (!PHOTO_TYPES.includes(file.type)) return PHOTO_FORMAT_ERROR;
  if (file.size > PHOTO_MAX_BYTES) return PHOTO_SIZE_ERROR;
  return null;
}

/** §REQ:STMP-DLL-PRPR-FOTO-JUL-050 §REQ:STMP-DLL-PRPR-FOTO-JUL-070 The print lines of the summary: none without a photo. */
export function printLines(fileName: string | null): string[] {
  if (!fileName) return [];
  return ['Stampa foto su carta fotografica: omaggio', `Foto: ${fileName}`, 'Tipo di stampa: Carta fotografica'];
}
