import { Injectable, signal } from '@angular/core';

/**
 * Text typed in the header search, shared with the Scopri page: the header writes it, the catalogue filters by it.
 * §REQ:LYT-HDR-AND-LYT-5WYKV4 §REQ:CTLG-BRWS-CTLG-8NZVCV
 */
@Injectable({ providedIn: 'root' })
export class CatalogSearchService {
  private readonly querySignal = signal('');

  /** Current search text, empty when nothing was typed. */
  public readonly query = this.querySignal.asReadonly();

  /** Stores the text typed in the header search. */
  public set(value: string): void {
    this.querySignal.set(value);
  }
}
