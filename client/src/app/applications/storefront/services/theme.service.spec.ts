import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  const create = () => {
    TestBed.resetTestingModule();
    return TestBed.inject(ThemeService);
  };

  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset['theme'];
  });

  // §REQ:THM-STT-9UGP28
  it('starts in day mode when nothing was chosen', () => {
    const theme = create();

    expect(theme.theme()).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
  });

  // §REQ:THM-STT-56VW2P
  it('stores the choice under "e-commerce-theme" as "light" or "dark" and applies it to the html element', () => {
    const theme = create();

    theme.toggle();

    expect(localStorage.getItem('e-commerce-theme')).toBe('dark');
    expect(document.documentElement.dataset['theme']).toBe('dark');

    theme.toggle();

    expect(localStorage.getItem('e-commerce-theme')).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
  });

  // §REQ:THM-STT-56VW2P
  it('restores night mode after a reload', () => {
    localStorage.setItem('e-commerce-theme', 'dark');

    expect(create().theme()).toBe('dark');
  });

  // §REQ:THM-STT-5FB49E
  it('falls back to day mode when the stored value is not readable', () => {
    localStorage.setItem('e-commerce-theme', 'sepia');

    expect(create().theme()).toBe('light');
  });

  // §REQ:THM-STT-5FB49E
  it('falls back to day mode and keeps working when the browser blocks the storage', () => {
    spyOn(Storage.prototype, 'getItem').and.throwError('blocked');
    spyOn(Storage.prototype, 'setItem').and.throwError('blocked');
    const theme = create();

    expect(theme.theme()).toBe('light');
    expect(() => theme.toggle()).not.toThrow();
    expect(theme.theme()).toBe('dark');
  });

  // §REQ:LYT-THM-TGGL-9NK3ZT
  it('names the action the button performs', () => {
    const theme = create();

    expect(theme.toggleLabel()).toBe('Passa alla modalità notte');
    theme.toggle();
    expect(theme.toggleLabel()).toBe('Passa alla modalità giorno');
  });
});
