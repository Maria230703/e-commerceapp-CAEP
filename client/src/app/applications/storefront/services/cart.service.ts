/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/services/application-service.ejs */
// @c4-id: d1ecc68f-016b-f280-4246-4793de1c614a (application-service)
// <custom:imports>
import { Injectable, computed, inject, signal } from '@angular/core';
import { FavouritesService } from './favourites.service';
// </custom:imports>
// <custom:models>
/** One cart line: the product slug and the pieces; prices always come from the server. */
export interface ICartLine {
  slug: string;
  quantity: number;
}

/** Confirmation shown near the cart after an add. */
export interface ICartNotice {
  message: string;
  linkLabel: string;
}

/** Confirmation shown after a line moved to the favourites. */
export interface IMoveNotice {
  message: string;
  undoLabel: string;
}
// </custom:models>
@Injectable({ providedIn: 'root' })
/**
 * Cart held in browser local storage: lines, quantities, count, add/toggle/remove, move to favourites with undo.
 */
// <custom:className>
export class CartService {
  // </custom:className>
  // <custom:implementation>
  /** Local storage key holding the cart lines. */
  private static readonly storageKey = 'eshop.cart';
  /** §REQ:CART-STT-389BX9 The "Aggiunto al carrello" confirmation stays 3 seconds. */
  private static readonly noticeMs = 3000;
  /** §REQ:CART-OVRV-5FS6DD The "Spostato nei preferiti" confirmation stays 5 seconds. */
  private static readonly moveNoticeMs = 5000;

  private readonly favourites = inject(FavouritesService);
  private readonly linesSignal = signal<ICartLine[]>(CartService.read());
  private readonly noticeSignal = signal<ICartNotice | null>(null);
  private readonly moveNoticeSignal = signal<IMoveNotice | null>(null);
  private noticeTimer: ReturnType<typeof setTimeout> | undefined;
  private moveTimer: ReturnType<typeof setTimeout> | undefined;
  private lastMove: { line: ICartLine; wasFavourite: boolean } | null = null;

  /** §REQ:CART-STT-29SES6 Cart lines, restored from local storage after a reload. */
  public readonly lines = this.linesSignal.asReadonly();

  /** §REQ:CART-STT-3M5BW4 Total pieces, shown by the cart button badge. */
  public readonly count = computed(() => this.linesSignal().reduce((sum, l) => sum + l.quantity, 0));

  /** §REQ:CART-STT-389BX9 Add confirmation, or null when none is showing. */
  public readonly notice = this.noticeSignal.asReadonly();

  /** §REQ:CART-OVRV-5FS6DD Move-to-favourites confirmation with undo, or null. */
  public readonly moveNotice = this.moveNoticeSignal.asReadonly();

  /** Whether the product is in the cart. */
  public has(slug: string): boolean {
    return this.quantityOf(slug) > 0;
  }

  /** Pieces of the product in the cart, 0 when absent. */
  public quantityOf(slug: string): number {
    return this.linesSignal().find((l) => l.slug === slug)?.quantity ?? 0;
  }

  /** §REQ:CART-STT-3M5BW4 §REQ:CART-STT-9WNYMW Adds one piece; the same product keeps a single line. */
  public add(slug: string): void {
    this.setQuantity(slug, this.quantityOf(slug) + 1);
  }

  /** §REQ:CART-STT-389BX9 §REQ:CART-STT-9SRGSD Adds the product with a confirmation, or removes it when it is already in the cart. */
  public toggle(slug: string): void {
    if (this.has(slug)) {
      this.remove(slug);
      return;
    }
    this.add(slug);
    this.showNotice();
  }

  /** §REQ:CART-OVRV-7VMC2M Sets the pieces of a line; zero or less removes it. */
  public setQuantity(slug: string, quantity: number): void {
    const rest = this.linesSignal().filter((l) => l.slug !== slug);
    const q = Math.min(100, Math.floor(quantity));
    if (q <= 0) {
      this.write(rest);
      return;
    }
    const existing = this.linesSignal().some((l) => l.slug === slug);
    this.write(existing ? this.linesSignal().map((l) => (l.slug === slug ? { slug, quantity: q } : l)) : [...rest, { slug, quantity: q }]);
  }

  /** §REQ:CART-OVRV-9VN4JS Takes one piece away; the last piece removes the line. */
  public decrease(slug: string): void {
    this.setQuantity(slug, this.quantityOf(slug) - 1);
  }

  /** §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-8CKZBH Empties the cart after a placed order. */
  public clear(): void {
    this.write([]);
  }

  /** §REQ:CART-STT-7QPBXM Removes the line. */
  public remove(slug: string): void {
    this.write(this.linesSignal().filter((l) => l.slug !== slug));
  }

  /** §REQ:CART-OVRV-5FS6DD Moves the whole line to the favourites and offers an undo for 5 seconds. */
  public moveToFavourites(slug: string): void {
    const quantity = this.quantityOf(slug);
    if (quantity === 0) {
      return;
    }
    this.lastMove = { line: { slug, quantity }, wasFavourite: this.favourites.has(slug) };
    this.remove(slug);
    this.favourites.add(slug);
    this.moveNoticeSignal.set({ message: 'Spostato nei preferiti', undoLabel: 'Annulla' });
    clearTimeout(this.moveTimer);
    this.moveTimer = setTimeout(() => this.clearMove(), CartService.moveNoticeMs);
  }

  /** §REQ:CART-OVRV-63W3MV Puts the moved line back with its quantity, and drops the favourite only if the move added it. */
  public undoMove(): void {
    const move = this.lastMove;
    if (!move) {
      return;
    }
    this.setQuantity(move.line.slug, move.line.quantity);
    if (!move.wasFavourite) {
      this.favourites.remove(move.line.slug);
    }
    this.clearMove();
  }

  /** §REQ:FVRT-OVRV-27WDEA §REQ:FVRT-OVRV-2KD263 Adds one piece of each product not in the cart yet and confirms how many, or says nothing when none was missing. */
  public addMissing(slugs: readonly string[]): void {
    const missing = slugs.filter((slug, i) => !this.has(slug) && slugs.indexOf(slug) === i);
    if (missing.length === 0) {
      return;
    }
    for (const slug of missing) {
      this.add(slug);
    }
    this.showNotice(missing.length === 1 ? '1 articolo aggiunto al carrello' : `${missing.length} articoli aggiunti al carrello`);
  }

  /** §REQ:CART-STT-389BX9 Shows the add confirmation for 3 seconds. */
  public showNotice(message = 'Aggiunto al carrello'): void {
    this.noticeSignal.set({ message, linkLabel: 'Vedi carrello' });
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => this.noticeSignal.set(null), CartService.noticeMs);
  }

  private clearMove(): void {
    clearTimeout(this.moveTimer);
    this.lastMove = null;
    this.moveNoticeSignal.set(null);
  }

  private write(lines: ICartLine[]): void {
    this.linesSignal.set(lines);
    try {
      localStorage.setItem(CartService.storageKey, JSON.stringify(lines));
    } catch {
      // Storage unavailable (private mode, quota): the cart lives for this page only.
    }
  }

  private static read(): ICartLine[] {
    try {
      const raw = JSON.parse(localStorage.getItem(CartService.storageKey) ?? '[]');
      return Array.isArray(raw)
        ? raw.filter((l): l is ICartLine => typeof l?.slug === 'string' && Number.isInteger(l?.quantity) && l.quantity > 0)
        : [];
    } catch {
      return [];
    }
  }
  // </custom:implementation>
}
