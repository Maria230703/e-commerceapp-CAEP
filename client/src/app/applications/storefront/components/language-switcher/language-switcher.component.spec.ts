import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanguageSwitcherComponent } from './language-switcher.component';
import { LanguageService } from '../../services/language.service';

describe('LanguageSwitcherComponent', () => {
  let fixture: ComponentFixture<LanguageSwitcherComponent>;
  let language: LanguageService;
  let host: HTMLElement;

  const button = () => host.querySelector<HTMLButtonElement>('[data-test="language"]')!;
  const menu = () => host.querySelector<HTMLElement>('[data-test="language-menu"]');
  const options = () => Array.from(host.querySelectorAll<HTMLButtonElement>('[data-test="language-option"]'));
  const labels = () => options().map((o) => o.textContent!.trim());
  const open = () => {
    button().click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [LanguageSwitcherComponent] }).compileComponents();
    language = TestBed.inject(LanguageService);
    fixture = TestBed.createComponent(LanguageSwitcherComponent);
    host = fixture.nativeElement;
    document.body.appendChild(host);
    fixture.detectChanges();
  });

  afterEach(() => host.remove());

  // §REQ:LYT-LNGG-SWTC-9PJUER
  it('shows the code of the current language', () => {
    expect(button().textContent!.trim()).toBe('ITA');
    language.choose('eng');
    fixture.detectChanges();
    expect(button().textContent!.trim()).toBe('ENG');
    language.choose('esp');
    fixture.detectChanges();
    expect(button().textContent!.trim()).toBe('ESP');
  });

  // §REQ:LYT-LNGG-SWTC-2Y7N9Z
  it('opens a menu with the two other languages, named in the current one', () => {
    open();
    expect(menu()).not.toBeNull();
    expect(labels()).toEqual(['Inglese', 'Spagnolo']);

    language.choose('eng');
    fixture.detectChanges();
    expect(labels()).toEqual(['Italian', 'Spanish']);

    language.choose('esp');
    fixture.detectChanges();
    expect(labels()).toEqual(['Italiano', 'Inglés']);
  });

  // §REQ:LYT-LNGG-SWTC-7E2GJ5
  it('chooses a language: the button shows its code, the menu closes and the focus returns to the button', () => {
    open();

    options()[0].click();
    fixture.detectChanges();

    expect(language.language()).toBe('eng');
    expect(button().textContent!.trim()).toBe('ENG');
    expect(menu()).toBeNull();
    expect(document.activeElement).toBe(button());
  });

  // §REQ:LYT-LNGG-SWTC-6RVSAB
  it('closes without changing anything on Esc, on a tap outside and on a second tap of the button', () => {
    open();
    host.querySelector<HTMLElement>('[data-test="language-menu"]')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(menu()).toBeNull();
    expect(language.language()).toBe('ita');
    expect(document.activeElement).toBe(button());

    open();
    document.body.click();
    fixture.detectChanges();
    expect(menu()).toBeNull();
    expect(button().textContent!.trim()).toBe('ITA');

    open();
    open();
    expect(menu()).toBeNull();
    expect(language.language()).toBe('ita');
  });

  // §REQ:LYT-LNGG-SWTC-3YU7UY
  it('is a real button named "Lingua del sito" that tells whether the menu is open, and the menu has a name', () => {
    expect(button().tagName).toBe('BUTTON');
    expect(button().getAttribute('aria-label')).toBe('Lingua del sito');
    expect(button().getAttribute('aria-expanded')).toBe('false');

    open();

    expect(button().getAttribute('aria-expanded')).toBe('true');
    expect(menu()!.getAttribute('aria-label')).toBe('Scegli la lingua');
    expect(options().every((o) => o.tagName === 'BUTTON' && o.tabIndex >= 0)).toBeTrue();
  });

  // §REQ:LYT-LNGG-SWTC-5XEZFV
  it('gives every option a touch area of at least 44 pixels, as wide as the menu', () => {
    open();

    const menuBox = menu()!.getBoundingClientRect();
    for (const o of options()) {
      const box = o.getBoundingClientRect();
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(Math.round(box.width)).toBeGreaterThanOrEqual(Math.round(menuBox.width) - 2 * 12);
    }
  });

  // §REQ:LYT-LNGG-SWTC-9PJUER
  it('has a touch area of at least 44 pixels for the button', () => {
    const box = button().getBoundingClientRect();
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  });

  // §REQ:LYT-LNGG-SWTC-4DHX94
  it('uses a transparent button on the cream bar and a card on the panel colour for the menu, with no green', () => {
    open();

    expect(getComputedStyle(button()).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    const menuColors = getComputedStyle(menu()!);
    expect(menuColors.borderTopWidth).toBe('1px');
    const rgb = (c: string) => (c.match(/\d+/g) ?? []).map(Number);
    const [r, g, b] = rgb(menuColors.backgroundColor);
    expect(g > r && g > b).toBeFalse();
  });
});
