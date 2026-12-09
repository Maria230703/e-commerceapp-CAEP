/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/services/application-service.ejs */
// @c4-id: 225696a6-0d35-f323-56b2-7024da37c3ad (application-service)
// <custom:imports>
import { Injectable, computed, signal } from '@angular/core';
// </custom:imports>
// <custom:models>
// </custom:models>
@Injectable({ providedIn: 'root' })
/**
 * Favourites held in browser local storage: toggle, count, persistence across reloads.
 */
// <custom:className>
export class FavouritesService {
  // </custom:className>
  // <custom:implementation>
  /** Local storage key holding the favourite product slugs. */
  private static readonly storageKey = 'eshop.favourites';

  private readonly slugsSignal = signal<string[]>(FavouritesService.read());

  /** Slugs of the favourite products, in the order they were added. */
  public readonly slugs = this.slugsSignal.asReadonly();

  /** Number of favourites, shown by the header badge. */
  public readonly count = computed(() => this.slugsSignal().length);

  /** Whether the product is a favourite. */
  public has(slug: string): boolean {
    return this.slugsSignal().includes(slug);
  }

  /** Adds the product to the favourites; nothing happens when it is already there. */
  public add(slug: string): void {
    if (!this.has(slug)) {
      this.write([...this.slugsSignal(), slug]);
    }
  }

  /** Removes the product from the favourites. */
  public remove(slug: string): void {
    this.write(this.slugsSignal().filter((s) => s !== slug));
  }

  /** Adds the product when missing, removes it otherwise. */
  public toggle(slug: string): void {
    if (this.has(slug)) {
      this.remove(slug);
    } else {
      this.add(slug);
    }
  }

  private write(slugs: string[]): void {
    this.slugsSignal.set(slugs);
    try {
      localStorage.setItem(FavouritesService.storageKey, JSON.stringify(slugs));
    } catch {
      // Storage unavailable (private mode, quota): the favourites live for this page only.
    }
  }

  private static read(): string[] {
    try {
      const raw = JSON.parse(localStorage.getItem(FavouritesService.storageKey) ?? '[]');
      return Array.isArray(raw) ? raw.filter((s): s is string => typeof s === 'string') : [];
    } catch {
      return [];
    }
  }
  // </custom:implementation>
}
