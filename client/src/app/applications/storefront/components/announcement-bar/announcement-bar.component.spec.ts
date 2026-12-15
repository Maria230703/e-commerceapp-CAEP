import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnnouncementBarComponent } from './announcement-bar.component';

describe('AnnouncementBarComponent', () => {
  let fixture: ComponentFixture<AnnouncementBarComponent>;
  let host: HTMLElement;

  const el = (id: string) => host.querySelector<HTMLElement>(`[data-test="${id}"]`);

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AnnouncementBarComponent] }).compileComponents();
    fixture = TestBed.createComponent(AnnouncementBarComponent);
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  // §REQ:LYT-HDR-AND-LYT-5UXHU7 §REQ:LYT-CPN-BNNR-768NH5
  it('shows "Primo acquisto: -10% con" followed by the coupon code', () => {
    expect(el('message')?.textContent).toContain('Primo acquisto: -10% con');
    expect(el('code')?.textContent?.trim()).toBe('FirstPurchase');
  });

  // §REQ:LYT-CPN-BNNR-9AQAGJ
  it('the code is a button underlined with a dashed line and there is no other "Copia codice" button', () => {
    const code = el('code') as HTMLButtonElement;
    expect(code.tagName).toBe('BUTTON');
    expect(getComputedStyle(code).textDecorationStyle).toBe('dashed');
    const copyButtons = Array.from(host.querySelectorAll('button')).filter((b) => b.textContent?.trim() === 'Copia codice');
    expect(copyButtons.length).toBe(0);
  });

  // §REQ:LYT-CPN-BNNR-8B2X28
  it('the tip says "Copia codice" and is a tooltip tied to the code', () => {
    expect(el('tip')?.textContent).toContain('Copia codice');
    expect(el('tip')?.getAttribute('role')).toBe('tooltip');
    expect(el('code')?.getAttribute('aria-describedby')).toBe(el('tip')?.id);
  });

  // §REQ:LYT-CPN-BNNR-8AFABW §REQ:LYT-CPN-BNNR-4BJ9PS
  it('tapping the code copies it, shows "Copiato" and announces "Codice copiato"', async () => {
    const write = spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    el('code')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(write).toHaveBeenCalledWith('FirstPurchase');
    expect(el('tip')?.textContent).toContain('Copiato');
    expect(el('live')?.textContent).toContain('Codice copiato');
  });

  // §REQ:LYT-CPN-BNNR-4BJ9PS
  it('falls back to an alternative method when the clipboard is not available', async () => {
    spyOn(navigator.clipboard, 'writeText').and.rejectWith(new Error('denied'));
    const exec = spyOn(document, 'execCommand').and.returnValue(true);
    el('code')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(exec).toHaveBeenCalledWith('copy');
    expect(el('tip')?.textContent).toContain('Copiato');
  });

  // §REQ:LYT-CPN-BNNR-59CTKZ
  it('shows "Copia non riuscita" when both methods fail', async () => {
    spyOn(navigator.clipboard, 'writeText').and.rejectWith(new Error('denied'));
    spyOn(document, 'execCommand').and.returnValue(false);
    el('code')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(el('tip')?.textContent).toContain('Copia non riuscita');
    expect(el('code')?.textContent?.trim()).toBe('FirstPurchase');
  });

  // §REQ:LYT-LNGG-SWTC-5QJX7X
  it('puts the language button on the right of the top bar, before the day and night button', () => {
    const actions = host.querySelector('.actions')!;

    const children = Array.from(actions.children).map((c) => c.tagName.toLowerCase());

    expect(children).toEqual(['storefront-language-switcher', 'storefront-theme-toggle']);
  });
});
