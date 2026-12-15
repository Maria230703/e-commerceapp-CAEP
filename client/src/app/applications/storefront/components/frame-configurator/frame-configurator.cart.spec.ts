import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartService } from '../../services/cart.service';
import { FrameConfiguratorComponent } from './frame-configurator.component';

describe('FrameConfiguratorComponent add to cart', () => {
  let fixture: ComponentFixture<FrameConfiguratorComponent>;
  let host: HTMLElement;
  let cart: CartService;

  const button = () => host.querySelector<HTMLButtonElement>('[data-test="add-to-cart"]')!;
  const pick = (group: string, value: string) => {
    host.querySelector<HTMLElement>(`[data-test="${group}"][data-value="${value}"]`)!.click();
    fixture.detectChanges();
  };
  const upload = (name: string) => {
    const input = host.querySelector<HTMLInputElement>('[data-test="file-input"]')!;
    const data = new DataTransfer();
    data.items.add(new File([new Uint8Array(10)], name, { type: 'image/jpeg' }));
    input.files = data.files;
    input.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  };

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [FrameConfiguratorComponent] }).compileComponents();
    cart = TestBed.inject(CartService);
    fixture = TestBed.createComponent(FrameConfiguratorComponent);
    host = fixture.nativeElement;
    document.body.appendChild(host);
    fixture.detectChanges();
  });

  afterEach(() => host.remove());

  // §REQ:CRRL-7NPEW3
  it('shows "Aggiungi al carrello" and is enabled', () => {
    expect(button().textContent!.trim()).toBe('Aggiungi al carrello');
    expect(button().disabled).toBeFalse();
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-010
  it('puts the frame of the chosen options in the cart at its price', () => {
    button().click();
    fixture.detectChanges();

    expect(cart.lines().length).toBe(1);
    expect(cart.lines()[0].frame).toEqual(jasmine.objectContaining({ size: '13x18', profile: 'Classico', mat: 'Bianco', unitCents: 3090 }));
  });

  // §REQ:CRRL-7NPEW3
  it('says "Aggiunto al carrello" after the tap, and goes back to "Aggiungi al carrello" when a choice changes', () => {
    button().click();
    fixture.detectChanges();
    expect(button().textContent!.trim()).toBe('Aggiunto al carrello');

    pick('profile', 'Contemporaneo');

    expect(button().textContent!.trim()).toBe('Aggiungi al carrello');
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-020
  it('brings the name of the photo into the cart line', () => {
    upload('mare.jpg');

    button().click();
    fixture.detectChanges();

    expect(cart.lines()[0].frame?.photoName).toBe('mare.jpg');
    expect(cart.lines()[0].frame?.unitCents).toBe(3090);
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-030
  it('makes two lines for two different frames, at 63,80 euro together', () => {
    button().click();
    pick('profile', 'Contemporaneo');
    button().click();
    fixture.detectChanges();

    expect(cart.lines().length).toBe(2);
    expect(cart.lines().reduce((sum, l) => sum + l.frame!.unitCents * l.quantity, 0)).toBe(6380);
  });
});
