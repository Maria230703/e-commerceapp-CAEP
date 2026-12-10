import { Injectable, signal } from '@angular/core';
import { CategoryFilter, SortKey } from '../domains/catalog/scenarios/browse-catalog/services/catalog-view';

/**
 * Category and sort chosen on the Scopri page, kept while the customer visits another page,
 * so that "← Torna al catalogo" finds the same filter selected.
 * §REQ:FVRT-OVRV-3VVU3B §REQ:CTLG-BRWS-CTLG-46UA9Y §REQ:CTLG-BRWS-CTLG-956ETM
 */
@Injectable({ providedIn: 'root' })
export class CatalogFilterService {
  private readonly categorySignal = signal<CategoryFilter>('all');
  private readonly sortSignal = signal<SortKey>('featured');

  /** Chosen category, "Tutti" at first. */
  public readonly category = this.categorySignal.asReadonly();
  /** Chosen sort, "In evidenza" at first. */
  public readonly sort = this.sortSignal.asReadonly();

  /** Stores the chosen category. */
  public setCategory(value: CategoryFilter): void {
    this.categorySignal.set(value);
  }

  /** Stores the chosen sort. */
  public setSort(value: SortKey): void {
    this.sortSignal.set(value);
  }
}
