import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FrameConfiguratorComponent } from './frame-configurator.component';

describe('FrameConfiguratorComponent', () => {
  let fixture: ComponentFixture<FrameConfiguratorComponent>;
  let host: HTMLElement;

  const q = (test: string) => host.querySelector<HTMLElement>(`[data-test="${test}"]`);
  const all = (test: string) => Array.from(host.querySelectorAll<HTMLElement>(`[data-test="${test}"]`));
  const text = (test: string) => q(test)?.textContent?.replace(/\s+/g, ' ').trim();
  const option = (group: string, value: string) => all(group).find((o) => o.getAttribute('data-value') === value)!;
  const pick = (group: string, value: string) => {
    option(group, value).click();
    fixture.detectChanges();
  };
  const selected = (group: string) => all(group).filter((o) => o.getAttribute('aria-pressed') === 'true').map((o) => o.getAttribute('data-value'));
  const upload = (file: File) => {
    const input = q('file-input') as HTMLInputElement;
    const data = new DataTransfer();
    data.items.add(file);
    input.files = data.files;
    input.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  };
  const photo = (name = 'mare.jpg', type = 'image/jpeg', bytes = 100) => new File([new Uint8Array(bytes)], name, { type });

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [FrameConfiguratorComponent] }).compileComponents();
    fixture = TestBed.createComponent(FrameConfiguratorComponent);
    host = fixture.nativeElement;
    document.body.appendChild(host);
    fixture.detectChanges();
  });

  afterEach(() => host.remove());

  // §REQ:PRSN-CRNC-TMM-010
  it('shows the title "Crea la tua cornice" once, with the preview', () => {
    expect(host.querySelectorAll('h1').length).toBe(1);
    expect(host.querySelector('h1')!.textContent!.trim()).toBe('Crea la tua cornice');
    expect(q('preview')).not.toBeNull();
  });

  // §REQ:PRSN-CRNC-TMM-030
  it('starts with 13x18, Classico and Bianco chosen, and 30,90 euro', () => {
    expect(selected('size')).toEqual(['13x18']);
    expect(selected('profile')).toEqual(['Classico']);
    expect(selected('mat')).toEqual(['Bianco']);
    expect(text('price')).toContain('30,90 €');
    expect(q('finish')).toBeNull();
  });

  // §REQ:PRSN-CRNC-TMM-040
  it('prices each size', () => {
    const rows: [string, string][] = [['10x15', '26,90'], ['13x18', '30,90'], ['15x20', '35,90'], ['30x30', '50,90'], ['50x70', '90,90']];
    for (const [size, price] of rows) {
      pick('size', size);
      expect(selected('size')).toEqual([size]);
      expect(text('price')).toContain(`${price} €`);
    }
  });

  // §REQ:PRSN-CRNC-TMM-050
  it('prices each profile and shows it in the preview', () => {
    pick('profile', 'Contemporaneo');
    expect(text('price')).toContain('32,90 €');
    expect(q('preview')!.getAttribute('data-profile')).toBe('Contemporaneo');
    pick('profile', 'Classico');
    expect(text('price')).toContain('30,90 €');
    expect(q('preview')!.getAttribute('data-profile')).toBe('Classico');
  });

  // §REQ:PRSN-CRNC-TMM-060
  it('prices each mat and shows it in the preview', () => {
    const rows: [string, string][] = [['Nessuno', '25,00'], ['Bianco', '30,90'], ['Verde smeraldo', '30,90'], ['Rosso carminio', '30,90']];
    for (const [mat, price] of rows) {
      pick('mat', mat);
      expect(text('price')).toContain(`${price} €`);
      expect(q('preview')!.getAttribute('data-mat')).toBe(mat);
    }
  });

  // §REQ:PRSN-CRNC-TMM-070
  it('combines the choices in the summary and in the price', () => {
    pick('size', '50x70');
    pick('profile', 'Contemporaneo');
    pick('mat', 'Rosso carminio');
    expect(text('summary')).toBe('50x70 cm, Contemporaneo, passe-partout Rosso carminio');
    expect(text('price')).toContain('92,90 €');
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-010
  it('shows the "La tua foto" placeholder, the upload button and the print sentence before any photo', () => {
    expect(text('placeholder')).toBe('La tua foto');
    expect(text('upload')).toBe('Carica la tua foto');
    expect(text('print-note')).toBe('Stampa su carta fotografica inclusa nel prezzo');
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-020
  it('shows the photo inside the frame, hides the placeholder and shows the file name', () => {
    for (const [name, type] of [['mare.jpg', 'image/jpeg'], ['mare.png', 'image/png'], ['mare.webp', 'image/webp']]) {
      upload(photo(name, type));
      expect(q('photo')).not.toBeNull();
      expect(q('photo')!.closest('[data-test="preview"]')).not.toBeNull();
      expect(q('placeholder')).toBeNull();
      expect(text('file-name')).toContain(name);
    }
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-030
  it('refuses a PDF with the message and keeps the placeholder', () => {
    upload(photo('documento.pdf', 'application/pdf'));
    expect(text('photo-error')).toBe("Formato non supportato. Carica un'immagine JPG, PNG o WebP.");
    expect(q('placeholder')).not.toBeNull();
    expect(q('photo')).toBeNull();
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-040
  it('refuses a photo over 10 MB with the message and keeps the placeholder', () => {
    const big = photo('panorama.jpg');
    Object.defineProperty(big, 'size', { value: 12 * 1024 * 1024 });
    upload(big);
    expect(text('photo-error')).toBe('La foto supera i 10 MB. Scegline una più leggera.');
    expect(q('placeholder')).not.toBeNull();
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-050
  it('shows the print as a gift and keeps the price at 30,90 euro', () => {
    upload(photo());
    expect(text('print-line')).toBe('Stampa foto su carta fotografica: omaggio');
    expect(text('price')).toContain('30,90 €');
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-060
  it('names the paper "Carta fotografica" and offers no choice of paper', () => {
    upload(photo());
    expect(text('print-type')).toBe('Tipo di stampa: Carta fotografica');
    expect(host.querySelectorAll('select').length).toBe(0);
    expect(all('paper-option').length).toBe(0);
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-070
  it('has no print line without a photo', () => {
    expect(q('print-line')).toBeNull();
    expect(q('print-type')).toBeNull();
    expect(q('file-name')).toBeNull();
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-080
  it('keeps the photo when the profile and the mat change', () => {
    upload(photo());
    pick('profile', 'Contemporaneo');
    pick('mat', 'Rosso carminio');
    expect(q('photo')).not.toBeNull();
    expect(q('preview')!.getAttribute('data-profile')).toBe('Contemporaneo');
    expect(q('preview')!.getAttribute('data-mat')).toBe('Rosso carminio');
    expect(text('price')).toContain('32,90 €');
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-090
  it('replaces the photo and shows the new file name', () => {
    upload(photo('mare.jpg'));
    upload(photo('montagna.jpg'));
    expect(text('file-name')).toContain('montagna.jpg');
    expect(text('file-name')).not.toContain('mare.jpg');
  });

  // §REQ:STMP-DLL-PRPR-FOTO-JUL-100
  it('removes the photo: the placeholder comes back and the print line goes away', () => {
    upload(photo());
    q('remove')!.click();
    fixture.detectChanges();
    expect(q('placeholder')).not.toBeNull();
    expect(q('photo')).toBeNull();
    expect(q('print-line')).toBeNull();
  });
});
