import { ChangeDetectionStrategy, Component, computed, effect, input, signal } from '@angular/core';
import { galleryStep } from '../../services/product-detail-logic';

/**
 * Photo gallery of the product page: a large image in a sliding carousel, two arrows and a row of thumbnails.
 * Plain elements on purpose: the page must match mockup/productoverview.png (cream circles, framed thumbnail).
 * §REQ:CTLG-PRDC-DTL-4ABQNA §REQ:CTLG-PRDC-DTL-6ARR7K §REQ:CTLG-PRDC-DTL-7Q8ZWM §REQ:CTLG-PRDC-DTL-9RHQCA
 * §REQ:CTLG-PRDC-DTL-3TS3YU §REQ:CTLG-PRDC-DTL-48FXTE §REQ:CTLG-PRDC-DTL-8DNBUA
 */
@Component({
  selector: 'storefront-product-gallery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="gallery">
      <div class="stage">
        <button type="button" class="arrow arrow-previous" data-test="previous" aria-label="Foto precedente" (click)="step(-1)">
          <span aria-hidden="true">‹</span>
        </button>
        <div class="frame">
          <div class="track" data-test="track" [style.transform]="'translateX(' + -index() * 100 + '%)'">
            @for (image of images(); track image; let i = $index) {
              <img class="slide" [src]="image" [alt]="name() + ', foto ' + (i + 1) + ' di ' + images().length"
                [attr.aria-hidden]="i === index() ? null : 'true'" />
            }
          </div>
        </div>
        <button type="button" class="arrow arrow-next" data-test="next" aria-label="Foto successiva" (click)="step(1)">
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <p class="sr-only" role="status" data-test="status">Foto {{ index() + 1 }} di {{ images().length }}</p>
      <div class="thumbnails">
        @for (image of images(); track image; let i = $index) {
          <button type="button" class="thumbnail" data-test="thumbnail" [class.is-selected]="i === index()"
            [attr.aria-pressed]="i === index()" [attr.aria-label]="'Mostra la foto ' + (i + 1) + ' di ' + name()" (click)="select(i)">
            <img [src]="image" alt="" />
          </button>
        }
      </div>
    </div>
  `,
  styles: `
    :host { display: block; }
    .gallery { display: flex; flex-direction: column; align-items: center; gap: 16px; width: 100%; }
    .stage { display: grid; grid-template-columns: 44px minmax(0, 1fr) 44px; align-items: center; gap: 16px; width: 100%; }
    .frame { overflow: hidden; width: min(100%, 320px); justify-self: center; background: var(--panel-alt); aspect-ratio: 3 / 4; }
    .track { display: flex; height: 100%; transition: transform .35s ease; }
    .slide { flex: 0 0 100%; width: 100%; height: 100%; object-fit: cover; display: block; }
    .arrow { display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 1px solid var(--border); border-radius: 50%;
      background: rgba(239, 230, 210, .5); color: #000; font-size: 1.5rem; line-height: 1; cursor: pointer; }
    .arrow:hover { background: rgba(227, 214, 187, .8); }
    .thumbnails { display: flex; justify-content: flex-start; gap: 10px; width: min(100%, 320px); }
    .thumbnail { flex: 1 1 0; min-width: 44px; min-height: 44px; padding: 3px; border: 3px solid transparent; border-radius: 10px; background: transparent; cursor: pointer; }
    .thumbnail img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 6px; }
    .thumbnail.is-selected { border-color: var(--cream-border); }
    .arrow:focus-visible, .thumbnail:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
    .sr-only { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  `,
})
export class ProductGalleryComponent {
  /** Name of the product, used to describe each photo. */
  public readonly name = input.required<string>();
  /** Photo addresses, the first one is shown at first. */
  public readonly images = input.required<string[]>();

  /** Position of the photo in the main frame. */
  protected readonly index = signal(0);
  private readonly count = computed(() => this.images().length);

  constructor() {
    // A different product starts again from its first photo.
    effect(() => {
      this.images();
      this.index.set(0);
    });
  }

  /** §REQ:CTLG-PRDC-DTL-6ARR7K §REQ:CTLG-PRDC-DTL-7Q8ZWM §REQ:CTLG-PRDC-DTL-9RHQCA §REQ:CTLG-PRDC-DTL-3TS3YU Arrow tap. */
  protected step(direction: 1 | -1): void {
    this.index.set(galleryStep(this.index(), this.count(), direction));
  }

  /** §REQ:CTLG-PRDC-DTL-48FXTE Thumbnail tap. */
  protected select(position: number): void {
    this.index.set(position);
  }
}
