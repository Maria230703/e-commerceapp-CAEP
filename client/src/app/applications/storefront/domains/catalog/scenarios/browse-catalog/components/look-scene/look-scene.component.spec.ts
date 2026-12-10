import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ILookSpot, LookSceneComponent } from './look-scene.component';

const SPOTS: ILookSpot[] = [
  { slug: 'cornice-atelier', name: 'Cornice Atelier', position: 'frame' },
  { slug: 'vaso-duna', name: 'Vaso Duna', position: 'vase' },
  { slug: 'lampada-lume', name: 'Lampada Lume', position: 'lamp' },
  { slug: 'portavaso-trama', name: 'Portavaso Trama', position: 'plant' },
];

describe('LookSceneComponent', () => {
  let fixture: ComponentFixture<LookSceneComponent>;
  let host: HTMLElement;

  const dot = (slug: string) => host.querySelector<HTMLButtonElement>(`[data-test="dot-${slug}"]`)!;
  const pill = (slug: string) => host.querySelector<HTMLButtonElement>(`[data-test="pill-${slug}"]`);
  const visiblePills = () => [...host.querySelectorAll<HTMLElement>('[data-test^="pill-"]')];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [LookSceneComponent] }).compileComponents();
    fixture = TestBed.createComponent(LookSceneComponent);
    fixture.componentRef.setInput('spots', SPOTS);
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-245W3Z
  it('shows "Compra il look", "Angolo soggiorno", the photo, 4 points and the hint', () => {
    expect(host.querySelector('h2')!.textContent).toContain('Compra il look');
    expect(host.textContent).toContain('Angolo soggiorno');
    expect(host.querySelector('img')).not.toBeNull();
    expect(host.querySelectorAll('[data-test^="dot-"]').length).toBe(4);
    expect(host.querySelector('[data-test="hint"]')!.textContent).toContain('Tocca i punti per scoprire gli oggetti della scena.');
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-8KTQT8
  it('a tap on a point shows the pill with the name and "›", turns "+" into "×", and opens nothing', () => {
    const opened: string[] = [];
    fixture.componentInstance.openProduct.subscribe((slug) => opened.push(slug));
    expect(dot('lampada-lume').textContent!.trim()).toBe('+');
    expect(pill('lampada-lume')).toBeNull();

    dot('lampada-lume').click();
    fixture.detectChanges();

    expect(dot('lampada-lume').textContent!.trim()).toBe('×');
    expect(pill('lampada-lume')!.textContent).toContain('Lampada Lume');
    expect(pill('lampada-lume')!.textContent).toContain('›');
    expect(opened).toEqual([]);
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-8KTQT8
  it('hovering a point opens nothing', () => {
    dot('vaso-duna').dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    dot('vaso-duna').dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();

    expect(visiblePills().length).toBe(0);
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-4K2RWB
  it('tapping the pill emits the product to open and closes the name', () => {
    const opened: string[] = [];
    fixture.componentInstance.openProduct.subscribe((slug) => opened.push(slug));
    dot('vaso-duna').click();
    fixture.detectChanges();

    pill('vaso-duna')!.click();
    fixture.detectChanges();

    expect(opened).toEqual(['vaso-duna']);
    expect(visiblePills().length).toBe(0);
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-7GCNM7
  it('a second tap on the same point closes the name and the point returns to "+"', () => {
    dot('lampada-lume').click();
    fixture.detectChanges();
    dot('lampada-lume').click();
    fixture.detectChanges();

    expect(pill('lampada-lume')).toBeNull();
    expect(dot('lampada-lume').textContent!.trim()).toBe('+');
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5KQ3FG
  it('opening another point closes the previous name: one open at a time', () => {
    dot('lampada-lume').click();
    fixture.detectChanges();
    dot('vaso-duna').click();
    fixture.detectChanges();

    expect(pill('lampada-lume')).toBeNull();
    expect(pill('vaso-duna')).not.toBeNull();
    expect(visiblePills().length).toBe(1);
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-377B7K
  it('a tap outside the points and the name closes it', () => {
    dot('cornice-atelier').click();
    fixture.detectChanges();

    document.body.click();
    fixture.detectChanges();

    expect(visiblePills().length).toBe(0);
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5JB8M5
  it('Esc closes the name and the focus returns to the point', () => {
    dot('portavaso-trama').click();
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(visiblePills().length).toBe(0);
    expect(document.activeElement).toBe(dot('portavaso-trama'));
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5ZQZ7D
  it('each point is a button labelled with the product name that states whether it is open', () => {
    expect(dot('lampada-lume').tagName).toBe('BUTTON');
    expect(dot('lampada-lume').getAttribute('aria-label')).toBe('Mostra Lampada Lume');
    expect(dot('lampada-lume').getAttribute('aria-expanded')).toBe('false');

    dot('lampada-lume').click();
    fixture.detectChanges();

    expect(dot('lampada-lume').getAttribute('aria-expanded')).toBe('true');
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5ZQZ7D
  it('the pill is a button right after its point, so Tab reaches it, and the names come from the data', () => {
    dot('lampada-lume').click();
    fixture.detectChanges();

    const open = dot('lampada-lume');
    expect(open.nextElementSibling).toBe(pill('lampada-lume'));
    expect(pill('lampada-lume')!.tagName).toBe('BUTTON');
    expect(pill('lampada-lume')!.getAttribute('aria-label')).toBe('Apri la scheda di Lampada Lume');

    fixture.componentRef.setInput('spots', [{ slug: 'lampada-lume', name: 'Lume da tavolo', position: 'lamp' }]);
    fixture.detectChanges();
    expect(dot('lampada-lume').getAttribute('aria-label')).toBe('Mostra Lume da tavolo');
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-87NSG4
  it('every point has a touch area of at least 44 pixels', () => {
    const box = dot('lampada-lume').getBoundingClientRect();
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  });
});
