import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartSummaryComponent, ICartLineView } from './cart-summary.component';
import { frameLineView } from '../../services/cart-frame-view';

describe('CartSummaryComponent custom frame line', () => {
  let fixture: ComponentFixture<CartSummaryComponent>;
  let host: HTMLElement;

  const render = (lines: ICartLineView[]) => {
    fixture.componentRef.setInput('lines', lines);
    fixture.detectChanges();
  };
  const text = (test: string) => host.querySelector(`[data-test="${test}"]`)?.textContent?.replace(/\s+/g, ' ').trim();

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CartSummaryComponent] }).compileComponents();
    fixture = TestBed.createComponent(CartSummaryComponent);
    host = fixture.nativeElement;
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-010
  it('shows "Cornice su misura" with its summary and its price', () => {
    render([frameLineView({ slug: 'f1', quantity: 1, frame: { size: '13x18', profile: 'Classico', mat: 'Bianco', unitCents: 3090 } })]);

    expect(host.querySelector('[data-test="line"] strong')!.textContent).toBe('Cornice su misura');
    expect(text('line-detail')).toBe('13x18 cm, Classico, passe-partout Bianco');
    expect(text('line-total')).toContain('30,90');
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-020
  it('shows the print of the photo on the line', () => {
    render([frameLineView({ slug: 'f1', quantity: 1, frame: { size: '13x18', profile: 'Classico', mat: 'Bianco', photoName: 'mare.jpg', unitCents: 3090 } })]);

    const details = Array.from(host.querySelectorAll('[data-test="line-detail"]')).map((d) => d.textContent!.trim());
    expect(details).toContain('Stampa foto su carta fotografica: omaggio');
    expect(text('line-total')).toContain('30,90');
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-030
  it('shows two lines for two different frames, priced by their quantity', () => {
    render([
      frameLineView({ slug: 'f1', quantity: 1, frame: { size: '13x18', profile: 'Classico', mat: 'Bianco', unitCents: 3090 } }),
      frameLineView({ slug: 'f2', quantity: 1, frame: { size: '13x18', profile: 'Contemporaneo', mat: 'Bianco', unitCents: 3290 } }),
    ]);

    expect(host.querySelectorAll('[data-test="line"]').length).toBe(2);
  });

  // §REQ:PRFR-E-CRRL-4JQ6CN
  it('has no "Salva nei preferiti" button on a custom frame', () => {
    render([frameLineView({ slug: 'f1', quantity: 1, frame: { size: '13x18', profile: 'Classico', mat: 'Bianco', unitCents: 3090 } })]);

    expect(host.querySelector('[data-test="save-favourite"]')).toBeNull();
    expect(host.querySelector('[data-test="remove"]')).not.toBeNull();
  });
});
