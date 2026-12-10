import { AfterViewChecked, ChangeDetectionStrategy, Component, ElementRef, HostListener, inject, input, output, signal, viewChild } from '@angular/core';
import { choosePillPlacement, createSceneState, sceneReducer, SceneAction } from '../../services/look-scene-logic';

/** A point of the scene: the product it shows and where it sits on the photo. */
export interface ILookSpot {
  slug: string;
  name: string;
  position: 'frame' | 'vase' | 'lamp' | 'plant';
}

/**
 * "Compra il look": the room photo "Angolo soggiorno" with clickable points. A tap on a point shows the name of the
 * product, a tap on the name opens the product page.
 * §REQ:CTLG-BRWS-CTLG-LOOK-SCN-245W3Z §REQ:CTLG-BRWS-CTLG-LOOK-SCN-8KTQT8 §REQ:CTLG-BRWS-CTLG-LOOK-SCN-4K2RWB
 * §REQ:CTLG-BRWS-CTLG-LOOK-SCN-7GCNM7 §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5KQ3FG §REQ:CTLG-BRWS-CTLG-LOOK-SCN-377B7K
 * §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5JB8M5 §REQ:CTLG-BRWS-CTLG-LOOK-SCN-87NSG4 §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5ZQZ7D
 */
@Component({
  selector: 'storefront-look-scene',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="look-scene" aria-labelledby="look-scene-title">
      <header class="look-scene-header">
        <h2 id="look-scene-title">Compra il look</h2>
        <span>Angolo soggiorno</span>
      </header>
      <div class="look-room" #room>
        <img class="look-room-image" src="/assets/images/angolo-soggiorno.jpg"
          alt="Soggiorno con cornice, vaso e lampada sopra un tavolo e portavaso in rattan" />
        @for (spot of spots(); track spot.slug) {
          <button type="button" class="look-hotspot look-hotspot-{{ spot.position }}" [attr.data-test]="'dot-' + spot.slug"
            [attr.aria-label]="'Mostra ' + spot.name" [attr.aria-expanded]="state().openSlug === spot.slug"
            [attr.aria-controls]="'look-pill-' + spot.slug" (click)="dispatch({ type: 'toggle', slug: spot.slug })">{{ state().openSlug === spot.slug ? '×' : '+' }}</button>
          @if (state().openSlug === spot.slug) {
            <button type="button" class="look-pill" #pill [id]="'look-pill-' + spot.slug" [attr.data-test]="'pill-' + spot.slug"
              [attr.aria-label]="'Apri la scheda di ' + spot.name" (click)="onPill(spot.slug)"><span class="look-pill-name">{{ spot.name }}</span><span class="look-pill-arrow" aria-hidden="true">›</span></button>
          }
        }
      </div>
      <p class="look-scene-hint" data-test="hint">Tocca i punti per scoprire gli oggetti della scena.</p>
    </section>
  `,
  styles: `
    :host { display: block; }
    .look-scene { margin-bottom: 18px; }
    .look-scene-header { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin-bottom: 14px; }
    .look-scene-header h2 { margin: 0; font-size: 1.5rem; }
    .look-scene-header span, .look-scene-hint { color: var(--muted); }
    .look-room { position: relative; overflow: hidden; width: 100%; aspect-ratio: 3 / 2; background: var(--panel-alt); }
    .look-room-image { display: block; width: 100%; height: 100%; object-fit: cover; }
    .look-hotspot { position: absolute; z-index: 1; display: grid; place-items: center; min-width: 44px; min-height: 44px; padding: 0; border: 1px solid var(--border); border-radius: 50%; background: var(--panel); color: var(--text); font-size: 1.4rem; line-height: 1; cursor: pointer; }
    .look-hotspot-frame { left: 48%; top: 24%; }
    .look-hotspot-vase { left: 63%; top: 42%; }
    .look-hotspot-lamp { left: 75%; top: 42%; }
    .look-hotspot-plant { left: 27%; top: 68%; }
    .look-pill { position: absolute; z-index: 2; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border: 1px solid var(--cream-border); border-radius: 999px; background: var(--cream); color: var(--ink); font-weight: 700; white-space: nowrap; box-shadow: 0 2px 8px rgba(0, 0, 0, .3); cursor: pointer; animation: look-pill-in 150ms ease-out; }
    @keyframes look-pill-in { from { opacity: 0; } to { opacity: 1; } }
    @media (prefers-reduced-motion: reduce) { .look-pill { animation: none; } }
    .look-scene-hint { margin: 12px 0 0; }
  `,
})
export class LookSceneComponent implements AfterViewChecked {
  /** Points of the scene, with the names read from the product data. */
  public readonly spots = input.required<ILookSpot[]>();
  /** Emits the slug of the product whose name was tapped, to open its page. */
  public readonly openProduct = output<string>();

  protected readonly state = signal(createSceneState());
  private readonly room = viewChild.required<ElementRef<HTMLElement>>('room');
  private readonly host = inject(ElementRef<HTMLElement>);
  private placedFor: string | null = null;

  /** Applies a scene action; after Esc the focus goes back to the point that was open. */
  protected dispatch(action: SceneAction): void {
    const next = sceneReducer(this.state(), action);
    this.state.set(next);
    this.placedFor = null;
    if (next.focusSlug !== null) {
      this.dotOf(next.focusSlug)?.focus();
    }
  }

  /** §REQ:CTLG-BRWS-CTLG-LOOK-SCN-4K2RWB The name was tapped: close it and open the product page. */
  protected onPill(slug: string): void {
    this.dispatch({ type: 'open-product' });
    this.openProduct.emit(slug);
  }

  /** §REQ:CTLG-BRWS-CTLG-LOOK-SCN-377B7K A tap anywhere but on a point or a name closes the open name. */
  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: Event): void {
    const target = event.target as Element | null;
    if (target && (this.host.nativeElement as HTMLElement).contains(target) && target.closest('.look-hotspot, .look-pill')) {
      return;
    }
    if (this.state().openSlug !== null) {
      this.dispatch({ type: 'outside' });
    }
  }

  /** §REQ:CTLG-BRWS-CTLG-LOOK-SCN-5JB8M5 Esc closes the open name. */
  @HostListener('document:keydown', ['$event'])
  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.dispatch({ type: 'escape' });
    }
  }

  /** §REQ:CTLG-BRWS-CTLG-LOOK-SCN-87NSG4 The name follows the room when the window is resized. */
  @HostListener('window:resize')
  protected onResize(): void {
    this.placedFor = null;
    this.place();
  }

  /** Places the name once it is in the page, because its width is only known then. */
  public ngAfterViewChecked(): void {
    this.place();
  }

  private dotOf(slug: string): HTMLElement | null {
    return (this.host.nativeElement as HTMLElement).querySelector<HTMLElement>(`[data-test="dot-${slug}"]`);
  }

  private place(): void {
    const slug = this.state().openSlug;
    if (slug === null || this.placedFor === slug) {
      return;
    }
    const room = this.room().nativeElement;
    const dot = this.dotOf(slug);
    const pill = room.querySelector<HTMLElement>(`[data-test="pill-${slug}"]`);
    if (!dot || !pill) {
      return;
    }
    const base = room.getBoundingClientRect();
    const rectOf = (element: Element) => {
      const rect = element.getBoundingClientRect();
      return { left: rect.left - base.left, top: rect.top - base.top, width: rect.width, height: rect.height };
    };
    const placement = choosePillPlacement({
      dot: rectOf(dot),
      pill: { width: pill.offsetWidth, height: pill.offsetHeight },
      bounds: { left: 0, top: 0, width: base.width, height: base.height },
      others: [...room.querySelectorAll('.look-hotspot')].filter((other) => other !== dot).map(rectOf),
    });
    pill.style.left = `${placement.left}px`;
    pill.style.top = `${placement.top}px`;
    this.placedFor = slug;
  }
}
