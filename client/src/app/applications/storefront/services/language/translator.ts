import { COUNTRIES, PATTERNS, TEXTS, type Pair } from './translations';

export type Language = 'ita' | 'eng' | 'esp';

// §REQ:LNGG-STT-597NRA The only values the site accepts as a language.
const LANGUAGES: readonly Language[] = ['ita', 'eng', 'esp'];
export const isLanguage = (value: unknown): value is Language => typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value);

// §REQ:LYT-LNGG-SWTC-9PJUER Code shown on the button.
export const LANGUAGE_CODES: Record<Language, string> = { ita: 'ITA', eng: 'ENG', esp: 'ESP' };

// §REQ:LYT-LNGG-SWTC-2Y7N9Z Each language named in the current one; the menu lists the two others, in this order.
export const LANGUAGE_NAMES: Record<Language, Record<Language, string>> = {
  ita: { ita: 'Italiano', eng: 'Inglese', esp: 'Spagnolo' },
  eng: { ita: 'Italian', eng: 'English', esp: 'Spanish' },
  esp: { ita: 'Italiano', eng: 'Inglés', esp: 'Español' },
};
export const LANGUAGE_MENU: Record<Language, Language[]> = {
  ita: ['eng', 'esp'],
  eng: ['ita', 'esp'],
  esp: ['ita', 'eng'],
};

const pick = (pair: Pair, language: Language): string => (language === 'eng' ? pair[0] : pair[1]);

const fill = (template: string, parts: string[]): string => template.replace(/\{(\d+)\}/g, (_, i) => parts[Number(i)] ?? '');

/** Translates the trimmed text, or returns undefined when the dictionary does not know it. */
function lookup(text: string, language: Language): string | undefined {
  const exact = TEXTS[text];
  if (exact) return pick(exact, language);

  for (const p of PATTERNS) {
    const m = p.ita.exec(text);
    if (m) return fill(language === 'eng' ? p.eng : p.esp, m.slice(1));
  }

  // "Italia (+39)": the country is translated, the dialling code stays.
  const country = /^(.+) (\(\+\d+\))$/.exec(text);
  if (country && COUNTRIES[country[1]]) return `${pick(COUNTRIES[country[1]], language)} ${country[2]}`;

  // A label followed by a colon ("Descrizione:") and a text led by an arrow ("← Torna al catalogo").
  const wrapped = /^([←→‹›×+\s-]*)(.*?)(\s*[:…]?)$/.exec(text);
  if (wrapped && (wrapped[1] || wrapped[3]) && wrapped[2]) {
    const inner = lookup(wrapped[2], language);
    if (inner !== undefined) return `${wrapped[1]}${inner}${wrapped[3]}`;
  }
  return undefined;
}

/**
 * §REQ:LNGG-STT-8DN3DY Translates a text of the site; the spaces around it are kept (§REQ:LNGG-STT-84QFZY).
 * §REQ:LNGG-STT-3QZFSC A text the dictionary does not know, a name, a code, a number or an amount is returned as received.
 */
export function translate(text: string, language: Language): string {
  if (language === 'ita' || !text) return text;
  const lead = /^\s*/.exec(text)![0];
  const trail = /\s*$/.exec(text)![0];
  const core = text.trim();
  if (!core) return text;
  const translated = lookup(core, language);
  return translated === undefined ? text : `${lead}${translated}${trail}`;
}
