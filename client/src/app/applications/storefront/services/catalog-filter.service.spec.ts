import { TestBed } from '@angular/core/testing';
import { CatalogFilterService } from './catalog-filter.service';

describe('CatalogFilterService', () => {
  let filter: CatalogFilterService;

  beforeEach(() => {
    TestBed.resetTestingModule();
    filter = TestBed.inject(CatalogFilterService);
  });

  // §REQ:FVRT-OVRV-3VVU3B
  it('starts with "Tutti" and "In evidenza"', () => {
    expect(filter.category()).toBe('all');
    expect(filter.sort()).toBe('featured');
  });

  // §REQ:FVRT-OVRV-3VVU3B §REQ:CTLG-PRDC-DTL-6MNHRZ
  it('keeps the chosen category and sort while the customer visits another page', () => {
    filter.setCategory('cornici');
    filter.setSort('price-desc');

    expect(TestBed.inject(CatalogFilterService).category()).toBe('cornici');
    expect(TestBed.inject(CatalogFilterService).sort()).toBe('price-desc');
  });
});
