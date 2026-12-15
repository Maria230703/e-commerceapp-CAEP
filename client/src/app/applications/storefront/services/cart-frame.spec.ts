import { TestBed } from '@angular/core/testing';
import { CartService, ICartFrame } from './cart.service';

const CLASSIC: ICartFrame = { size: '13x18', profile: 'Classico', mat: 'Bianco', unitCents: 3090 };
const CONTEMPORARY: ICartFrame = { size: '13x18', profile: 'Contemporaneo', mat: 'Bianco', unitCents: 3290 };

describe('CartService custom frames', () => {
  const create = (): CartService => {
    TestBed.resetTestingModule();
    return TestBed.inject(CartService);
  };

  beforeEach(() => localStorage.clear());

  // §REQ:CRRL-CRNC-PRSN-BCS-010
  it('adds a custom frame as a line with its choices and its price', () => {
    const cart = create();

    cart.addFrame(CLASSIC);

    expect(cart.lines().length).toBe(1);
    expect(cart.lines()[0].frame).toEqual(CLASSIC);
    expect(cart.lines()[0].quantity).toBe(1);
    expect(cart.count()).toBe(1);
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-020
  it('keeps the name of the photo in the line', () => {
    const cart = create();

    cart.addFrame({ ...CLASSIC, photoName: 'mare.jpg' });

    expect(cart.lines()[0].frame?.photoName).toBe('mare.jpg');
    expect(cart.lines()[0].frame?.unitCents).toBe(3090);
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-030
  it('makes a separate line for frames with different choices', () => {
    const cart = create();

    cart.addFrame(CLASSIC);
    cart.addFrame(CONTEMPORARY);

    expect(cart.lines().length).toBe(2);
    expect(cart.lines().reduce((sum, l) => sum + l.frame!.unitCents * l.quantity, 0)).toBe(6380);
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-030
  it('adds a piece to the line when the same frame is added again', () => {
    const cart = create();

    cart.addFrame(CLASSIC);
    cart.addFrame(CLASSIC);

    expect(cart.lines().length).toBe(1);
    expect(cart.lines()[0].quantity).toBe(2);
  });

  // §REQ:CRRL-CRNC-PRSN-BCS-010
  it('keeps the frame of the line when the quantity changes, and after a reload', () => {
    const cart = create();
    const slug = cart.addFrame({ ...CLASSIC, photoName: 'mare.jpg' });

    cart.setQuantity(slug, 3);

    expect(cart.lines()[0].frame?.photoName).toBe('mare.jpg');
    const reloaded = create();
    expect(reloaded.lines()[0].quantity).toBe(3);
    expect(reloaded.lines()[0].frame).toEqual({ ...CLASSIC, photoName: 'mare.jpg' });
  });

  // §REQ:PRFR-E-CRRL-4JQ6CN
  it('does not move a custom frame to the favourites', () => {
    const cart = create();
    const slug = cart.addFrame(CLASSIC);

    cart.moveToFavourites(slug);

    expect(cart.has(slug)).toBeTrue();
    expect(cart.moveNotice()).toBeNull();
  });

  // §REQ:CRRL-7NPEW3
  it('confirms the add with "Aggiunto al carrello"', () => {
    const cart = create();

    cart.addFrame(CLASSIC);

    expect(cart.notice()?.message).toBe('Aggiunto al carrello');
  });
});
