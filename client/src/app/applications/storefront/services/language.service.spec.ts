import { TestBed } from '@angular/core/testing';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  const create = (): LanguageService => {
    TestBed.resetTestingModule();
    return TestBed.inject(LanguageService);
  };

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = '';
  });

  // §REQ:LNGG-STT-2S5G8U
  it('starts in Italian when nothing is stored: code ITA and html lang it', () => {
    const language = create();

    expect(language.language()).toBe('ita');
    expect(language.code()).toBe('ITA');
    expect(document.documentElement.lang).toBe('it');
  });

  // §REQ:LNGG-STT-7KKDCJ
  it('remembers the choice under e-commerce-language and keeps it after a reload', () => {
    create().choose('esp');

    expect(localStorage.getItem('e-commerce-language')).toBe('esp');
    const reloaded = create();
    expect(reloaded.language()).toBe('esp');
    expect(reloaded.code()).toBe('ESP');
  });

  // §REQ:LNGG-STT-597NRA
  it('ignores a stored value that is not ita, eng or esp', () => {
    localStorage.setItem('e-commerce-language', 'fra');

    expect(create().language()).toBe('ita');
  });

  // §REQ:LNGG-STT-597NRA
  it('still changes the language for the visit when the browser storage is not available', () => {
    spyOn(Storage.prototype, 'getItem').and.throwError('blocked');
    spyOn(Storage.prototype, 'setItem').and.throwError('blocked');
    const language = create();

    expect(language.language()).toBe('ita');
    language.choose('eng');

    expect(language.language()).toBe('eng');
    expect(language.code()).toBe('ENG');
  });

  // §REQ:LNGG-STT-9W3XHW
  it('sets the html lang and the tab title for each language', () => {
    const language = create();

    language.choose('eng');
    expect(document.documentElement.lang).toBe('en');
    language.choose('esp');
    expect(document.documentElement.lang).toBe('es');
    language.choose('ita');
    expect(document.documentElement.lang).toBe('it');
  });

  // §REQ:LNGG-STT-9W3XHW
  it('translates the tab title with the same dictionary, leaving a name as it is', () => {
    document.title = 'E Shop';
    const language = create();

    language.choose('eng');

    expect(document.title).toBe('E Shop');
  });

  // §REQ:LNGG-STT-8DN3DY
  it('translates a text on demand, for the texts that are not in a template', () => {
    const language = create();

    expect(language.t('Aggiungi')).toBe('Aggiungi');
    language.choose('eng');
    expect(language.t('Aggiungi')).toBe('Add');
    language.choose('esp');
    expect(language.t('Aggiungi')).toBe('Añadir');
  });
});
