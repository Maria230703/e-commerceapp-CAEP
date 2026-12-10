import { IRect, choosePillPlacement, createSceneState, sceneReducer } from './look-scene-logic';

describe('sceneReducer', () => {
  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-8KTQT8
  it('opens the name of the tapped point', () => {
    expect(sceneReducer(createSceneState(), { type: 'toggle', slug: 'lampada-lume' })).toEqual({ openSlug: 'lampada-lume', focusSlug: null });
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-7GCNM7
  it('closes the name with a second tap on the same point', () => {
    const open = sceneReducer(createSceneState(), { type: 'toggle', slug: 'lampada-lume' });
    expect(sceneReducer(open, { type: 'toggle', slug: 'lampada-lume' }).openSlug).toBeNull();
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5KQ3FG
  it('opening another point closes the previous one: one name at a time', () => {
    const open = sceneReducer(createSceneState(), { type: 'toggle', slug: 'lampada-lume' });
    expect(sceneReducer(open, { type: 'toggle', slug: 'vaso-duna' }).openSlug).toBe('vaso-duna');
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-377B7K
  it('closes the name when the tap is outside the points', () => {
    const open = sceneReducer(createSceneState(), { type: 'toggle', slug: 'cornice-atelier' });
    expect(sceneReducer(open, { type: 'outside' })).toEqual({ openSlug: null, focusSlug: null });
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5JB8M5
  it('Esc closes the name and asks to focus the point that was open', () => {
    const open = sceneReducer(createSceneState(), { type: 'toggle', slug: 'portavaso-trama' });
    expect(sceneReducer(open, { type: 'escape' })).toEqual({ openSlug: null, focusSlug: 'portavaso-trama' });
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5JB8M5
  it('Esc with no open name changes nothing', () => {
    const state = createSceneState();
    expect(sceneReducer(state, { type: 'escape' })).toBe(state);
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-4K2RWB
  it('closes the name when the product page opens', () => {
    const open = sceneReducer(createSceneState(), { type: 'toggle', slug: 'lampada-lume' });
    expect(sceneReducer(open, { type: 'open-product' }).openSlug).toBeNull();
  });
});

describe('choosePillPlacement', () => {
  const bounds: IRect = { left: 0, top: 0, width: 1000, height: 600 };
  const pill = { width: 150, height: 44 };
  const dotAt = (left: number, top: number): IRect => ({ left, top, width: 44, height: 44 });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-87NSG4
  it('goes on the right when the point has more room on the right', () => {
    const placement = choosePillPlacement({ dot: dotAt(100, 100), pill, bounds });
    expect(placement.side).toBe('right');
    expect(placement.left).toBe(100 + 44 + 8);
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-87NSG4
  it('goes on the left when the point has more room on the left', () => {
    const placement = choosePillPlacement({ dot: dotAt(800, 100), pill, bounds });
    expect(placement.side).toBe('left');
    expect(placement.left).toBe(800 - 8 - 150);
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-87NSG4
  it('uses the other side when the preferred one covers another point', () => {
    const blocker = dotAt(160, 100);
    expect(choosePillPlacement({ dot: dotAt(100, 100), pill, bounds, others: [blocker] }).side).toBe('below');
  });

  // §REQ:CTLG-BRWS-CTLG-LOOK-SCN-87NSG4
  it('never leaves the image, even when no side fits', () => {
    const tiny: IRect = { left: 0, top: 0, width: 120, height: 60 };
    const placement = choosePillPlacement({ dot: dotAt(40, 8), pill, bounds: tiny });
    expect(placement.left).toBe(0);
    expect(placement.top).toBeGreaterThanOrEqual(0);
    expect(placement.top + pill.height).toBeLessThanOrEqual(tiny.height);
  });
});
