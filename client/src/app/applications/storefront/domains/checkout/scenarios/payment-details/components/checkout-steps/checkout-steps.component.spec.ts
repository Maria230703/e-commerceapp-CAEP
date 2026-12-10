import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckoutStepsComponent } from './checkout-steps.component';

describe('CheckoutStepsComponent', () => {
  let fixture: ComponentFixture<CheckoutStepsComponent>;
  const root = () => fixture.nativeElement as HTMLElement;

  const render = (inputs: { current: 'cart' | 'payment' | 'confirmation'; canGoBack?: boolean }) => {
    fixture = TestBed.createComponent(CheckoutStepsComponent);
    fixture.componentRef.setInput('current', inputs.current);
    fixture.componentRef.setInput('canGoBack', inputs.canGoBack ?? true);
    fixture.detectChanges();
  };

  beforeEach(() => TestBed.configureTestingModule({ imports: [CheckoutStepsComponent] }));

  // §REQ:CHCK-PYMN-DTLS-9JRMPB
  it('shows "Carrello → Dati e pagamento → Conferma"', () => {
    render({ current: 'payment' });

    expect([...root().querySelectorAll('.step-label')].map((e) => e.textContent!.trim())).toEqual(['Carrello', 'Dati e pagamento', 'Conferma']);
    expect(root().querySelectorAll('.step-separator').length).toBe(2);
    expect(root().querySelector('nav')!.getAttribute('aria-label')).toBe("Passi dell'acquisto");
  });

  // §REQ:CHCK-PYMN-DTLS-9JRMPB
  it('marks the current step as current for screen readers, whichever it is', () => {
    for (const [current, label] of [['cart', 'Carrello'], ['payment', 'Dati e pagamento'], ['confirmation', 'Conferma']] as const) {
      render({ current });
      const marked = root().querySelectorAll('[aria-current="step"]');

      expect(marked.length).toBe(1);
      expect(marked[0].textContent!.trim()).toBe(label);
    }
  });

  // §REQ:CHCK-PYMN-DTLS-38MER9
  it('makes "Carrello" a link while the page holds no data', () => {
    render({ current: 'payment', canGoBack: true });

    expect(root().querySelector('a.step-label')!.textContent!.trim()).toBe('Carrello');
  });

  // §REQ:CHCK-PYMN-DTLS-38MER9
  it('stops "Carrello" being a link as soon as data is entered', () => {
    render({ current: 'payment', canGoBack: false });

    expect(root().querySelector('a.step-label')).toBeNull();
  });

  // §REQ:CHCK-PYMN-DTLS-38MER9
  it('has no link after the order is confirmed', () => {
    render({ current: 'confirmation', canGoBack: true });

    expect(root().querySelector('a.step-label')).toBeNull();
  });

  // §REQ:CHCK-PYMN-DTLS-38MER9
  it('emits when the link is tapped, without following the address', () => {
    render({ current: 'payment' });
    let emitted = 0;
    fixture.componentInstance.goToCart.subscribe(() => emitted++);
    const event = new MouseEvent('click', { cancelable: true, bubbles: true });

    root().querySelector('a.step-label')!.dispatchEvent(event);

    expect(emitted).toBe(1);
    expect(event.defaultPrevented).toBeTrue();
  });
});
