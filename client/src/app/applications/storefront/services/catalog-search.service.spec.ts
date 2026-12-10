import { TestBed } from '@angular/core/testing';
import { CatalogSearchService } from './catalog-search.service';

describe('CatalogSearchService', () => {
  // §REQ:LYT-HDR-AND-LYT-5WYKV4
  it('starts with an empty query', () => {
    expect(TestBed.inject(CatalogSearchService).query()).toBe('');
  });

  // §REQ:LYT-HDR-AND-LYT-5WYKV4 §REQ:CTLG-BRWS-CTLG-8NZVCV
  it('keeps the query the header typed, so the catalogue reads it after a navigation', () => {
    const search = TestBed.inject(CatalogSearchService);

    search.set('lume');

    expect(search.query()).toBe('lume');
  });
});
