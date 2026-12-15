import { ChangeDetectionStrategy, Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { MoneyDisplayPipe } from 'src/app/applications/storefront/pipes/money-display.pipe';
import { CartService } from '../../services/cart.service';
import { photoThumbnail } from '../../domains/catalog/scenarios/frame-configurator/services/photo-thumbnail';
import {
  DEFAULT_CONFIG,
  FRAME_MATS,
  FRAME_PROFILES,
  FRAME_SIZES,
  framePriceCents,
  frameSummary,
  printLines,
  validatePhoto,
} from '../../domains/catalog/scenarios/frame-configurator/services/frame-config-logic';

const ART = '/assets/products/frames/';

/** Picture of a profile or a mat, with where its opaque ring sits (pixels of the image). Slice = edge to opening; margin = edge to the outer border. */
interface Art {
  url: string;
  slice: [top: number, right: number, bottom: number, left: number];
  margin: [top: number, right: number, bottom: number, left: number];
  /** Width of one image pixel, as a share of the preview width (cqw). */
  scale: number;
}

const PROFILES: Record<string, Art> = {
  Classico: { url: `${ART}profilo-classico.jpeg`, slice: [168, 136, 172, 135], margin: [100, 70, 104, 65], scale: 0.0735 },
  Contemporaneo: { url: `${ART}profilo-contemporaneo.jpg`, slice: [232, 222, 228, 221], margin: [167, 130, 152, 130], scale: 0.0625 },
};
const MATS: Record<string, Art> = {
  Bianco: { url: `${ART}passepartout-bianco.jpeg`, slice: [128, 142, 138, 142], margin: [25, 32, 23, 35], scale: 0.095 },
  'Verde smeraldo': { url: `${ART}passepartout-verde-smeraldo.jpeg`, slice: [128, 142, 136, 142], margin: [22, 34, 23, 35], scale: 0.095 },
  'Rosso carminio': { url: `${ART}passepartout-rosso-carminio.jpeg`, slice: [128, 143, 139, 145], margin: [25, 33, 24, 35], scale: 0.095 },
};

const cqw = (px: number, scale: number) => `${(px * scale).toFixed(3)}cqw`;

/**
 * "Crea la tua cornice": choose size, profile and mat, see the frame and the price, and put your own photo in it.
 * The pictures of the profiles and of the mats are cut into nine parts, so the frame follows the shape of the chosen size.
 * §REQ:PRSN-CRNC-TMM-010 §REQ:PRSN-CRNC-TMM-030 §REQ:PRSN-CRNC-TMM-040 §REQ:PRSN-CRNC-TMM-050 §REQ:PRSN-CRNC-TMM-060 §REQ:PRSN-CRNC-TMM-070
 * §REQ:STMP-DLL-PRPR-FOTO-JUL-010 §REQ:STMP-DLL-PRPR-FOTO-JUL-020 §REQ:STMP-DLL-PRPR-FOTO-JUL-030 §REQ:STMP-DLL-PRPR-FOTO-JUL-040
 * §REQ:STMP-DLL-PRPR-FOTO-JUL-050 §REQ:STMP-DLL-PRPR-FOTO-JUL-060 §REQ:STMP-DLL-PRPR-FOTO-JUL-070 §REQ:STMP-DLL-PRPR-FOTO-JUL-080
 * §REQ:STMP-DLL-PRPR-FOTO-JUL-090 §REQ:STMP-DLL-PRPR-FOTO-JUL-100
 */
@Component({
  selector: 'storefront-frame-configurator',
  standalone: true,
  imports: [MoneyDisplayPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './frame-configurator.component.html',
  styleUrl: './frame-configurator.component.scss',
})
export class FrameConfiguratorComponent implements OnDestroy {
  protected readonly sizes = FRAME_SIZES;
  protected readonly profiles = FRAME_PROFILES;
  protected readonly mats = FRAME_MATS;

  protected readonly size = signal(DEFAULT_CONFIG.size);
  protected readonly profile = signal(DEFAULT_CONFIG.profile);
  protected readonly mat = signal(DEFAULT_CONFIG.mat);

  /** Object URL of the uploaded photo and its file name; null before a photo is chosen. */
  protected readonly photoUrl = signal<string | null>(null);
  protected readonly photoName = signal<string | null>(null);
  protected readonly photoError = signal<string | null>(null);

  private readonly config = computed(() => ({ size: this.size(), profile: this.profile(), mat: this.mat() }));
  protected readonly priceCents = computed(() => framePriceCents(this.config()));
  protected readonly summary = computed(() => frameSummary(this.config()));
  protected readonly print = computed(() => printLines(this.photoName()));

  /** Width over height of the chosen size ("13x18" is 13 wide and 18 high). */
  protected readonly ratio = computed(() => {
    const [w, h] = this.size().split('x').map(Number);
    return `${w} / ${h}`;
  });

  protected readonly frameStyle = computed(() => this.nineSlice(PROFILES[this.profile()]));
  protected readonly matStyle = computed(() => (MATS[this.mat()] ? this.nineSlice(MATS[this.mat()]) : null));
  /** The opening of the frame: where the photo and the mat sit. */
  protected readonly interiorStyle = computed(() => {
    const art = PROFILES[this.profile()];
    const [t, r, b, l] = art.slice.map((s, i) => cqw(s - art.margin[i], art.scale));
    return { top: t, right: r, bottom: b, left: l };
  });

  private readonly cart = inject(CartService);
  /** Small copy of the uploaded photo, ready for the cart line; undefined while it is being made or when it could not be made. */
  private photoThumb: string | undefined;
  /** §REQ:CRRL-7NPEW3 True after "Aggiungi al carrello" and until the choices or the photo change. */
  protected readonly added = signal(false);

  protected choose(group: 'size' | 'profile' | 'mat', value: string): void {
    this[group].set(value);
    this.added.set(false);
  }

  /** §REQ:CRRL-CRNC-PRSN-BCS-010 §REQ:CRRL-CRNC-PRSN-BCS-020 §REQ:CRRL-CRNC-PRSN-BCS-030 Puts the frame as configured in the cart, at the price shown. */
  protected addToCart(): void {
    this.cart.addFrame({
      ...this.config(),
      ...(this.photoName() ? { photoName: this.photoName()!, photoDataUrl: this.photoThumb } : {}),
      unitCents: this.priceCents(),
    });
    this.added.set(true);
  }

  /** §REQ:STMP-DLL-PRPR-FOTO-JUL-020 §REQ:STMP-DLL-PRPR-FOTO-JUL-090 A valid photo replaces the previous one; a refused file changes nothing but the message. */
  protected onFile(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const error = validatePhoto(file);
    this.photoError.set(error);
    if (error) return;
    this.revoke();
    this.photoUrl.set(URL.createObjectURL(file));
    this.photoName.set(file.name);
    this.added.set(false);
    this.photoThumb = undefined;
    void photoThumbnail(file).then((thumb) => {
      if (this.photoName() === file.name) this.photoThumb = thumb;
    });
  }

  /** §REQ:STMP-DLL-PRPR-FOTO-JUL-100 Takes the photo out: the placeholder comes back. */
  protected remove(): void {
    this.revoke();
    this.photoUrl.set(null);
    this.photoName.set(null);
    this.photoError.set(null);
    this.photoThumb = undefined;
    this.added.set(false);
  }

  ngOnDestroy(): void {
    this.revoke();
  }

  private revoke(): void {
    const url = this.photoUrl();
    if (url) URL.revokeObjectURL(url);
  }

  /** Style of the element that draws a picture as a border: it reaches beyond its box by the transparent margin of the picture, which the box then clips. */
  private nineSlice(art: Art): Record<string, string> {
    const [st, sr, sb, sl] = art.slice;
    const [mt, mr, mb, ml] = art.margin;
    const k = art.scale;
    return {
      top: `-${cqw(mt, k)}`,
      right: `-${cqw(mr, k)}`,
      bottom: `-${cqw(mb, k)}`,
      left: `-${cqw(ml, k)}`,
      'border-width': `${cqw(st, k)} ${cqw(sr, k)} ${cqw(sb, k)} ${cqw(sl, k)}`,
      'border-image-source': `url(${art.url})`,
      'border-image-slice': `${st} ${sr} ${sb} ${sl}`,
    };
  }
}
