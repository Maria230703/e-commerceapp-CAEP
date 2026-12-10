/** A rectangle in pixels, all measured in the same coordinate system. */
export interface IRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Which name is open on the scene; `focusSlug` is the point that gets the focus back after Esc. */
export interface ISceneState {
  openSlug: string | null;
  focusSlug: string | null;
}

/** What can happen on the scene. */
export type SceneAction =
  | { type: 'toggle'; slug: string }
  | { type: 'outside' }
  | { type: 'escape' }
  | { type: 'open-product' };

/** Side of the point where the name appears. */
export type PillSide = 'right' | 'left' | 'below' | 'above';

/** No name open. */
export function createSceneState(): ISceneState {
  return { openSlug: null, focusSlug: null };
}

/**
 * §REQ:CTLG-BRWS-CTLG-LOOK-SCN-8KTQT8 §REQ:CTLG-BRWS-CTLG-LOOK-SCN-7GCNM7 §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5KQ3FG
 * §REQ:CTLG-BRWS-CTLG-LOOK-SCN-377B7K §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5JB8M5
 * One name open at a time: a tap on a point opens its name and closes the other, a second tap closes it, a tap outside
 * or the product page closes it, Esc closes it and hands the focus back to the point that was open.
 */
export function sceneReducer(state: ISceneState, action: SceneAction): ISceneState {
  switch (action.type) {
    case 'toggle':
      return { openSlug: state.openSlug === action.slug ? null : action.slug, focusSlug: null };
    case 'outside':
    case 'open-product':
      return { openSlug: null, focusSlug: null };
    case 'escape':
      return state.openSlug === null ? state : { openSlug: null, focusSlug: state.openSlug };
  }
}

const overlaps = (a: IRect, b: IRect) => a.left < b.left + b.width && b.left < a.left + a.width && a.top < b.top + b.height && b.top < a.top + a.height;
const isInside = (rect: IRect, bounds: IRect) => rect.left >= bounds.left && rect.top >= bounds.top
  && rect.left + rect.width <= bounds.left + bounds.width && rect.top + rect.height <= bounds.top + bounds.height;

/**
 * §REQ:CTLG-BRWS-CTLG-LOOK-SCN-87NSG4
 * Where the name goes: on the side of the point with more room; when it would leave the image or cover another point,
 * on the other side, then below, then above. When nothing fits, as close as possible while staying inside the image.
 */
export function choosePillPlacement(input: {
  dot: IRect;
  pill: { width: number; height: number };
  bounds: IRect;
  others?: IRect[];
  gap?: number;
}): { side: PillSide; left: number; top: number } {
  const { dot, pill, bounds, others = [], gap = 8 } = input;
  const centeredTop = dot.top + (dot.height - pill.height) / 2;
  const centeredLeft = dot.left + (dot.width - pill.width) / 2;
  const positions: Record<PillSide, { left: number; top: number }> = {
    right: { left: dot.left + dot.width + gap, top: centeredTop },
    left: { left: dot.left - gap - pill.width, top: centeredTop },
    below: { left: centeredLeft, top: dot.top + dot.height + gap },
    above: { left: centeredLeft, top: dot.top - gap - pill.height },
  };
  const rightSpace = bounds.left + bounds.width - (dot.left + dot.width);
  const leftSpace = dot.left - bounds.left;
  const order: PillSide[] = rightSpace >= leftSpace ? ['right', 'left', 'below', 'above'] : ['left', 'right', 'below', 'above'];

  for (const side of order) {
    const rect = { ...positions[side], width: pill.width, height: pill.height };
    if (isInside(rect, bounds) && !others.some((other) => overlaps(rect, other))) {
      return { side, left: rect.left, top: rect.top };
    }
  }

  const first = positions[order[0]];
  return {
    side: order[0],
    left: Math.max(bounds.left, Math.min(first.left, bounds.left + bounds.width - pill.width)),
    top: Math.max(bounds.top, Math.min(first.top, bounds.top + bounds.height - pill.height)),
  };
}
