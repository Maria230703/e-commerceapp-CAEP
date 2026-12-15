import { TestBed } from '@angular/core/testing';
import { FavouritesService } from './favourites.service';

describe('FavouritesService', () => {
  let favourites: FavouritesService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
    favourites = TestBed.inject(FavouritesService);
  });

  // §REQ:CTLG-PRDC-DTL-2ZGCPP
  it('a tap on the heart makes the product a favourite and changes the count at once, a second tap undoes it', () => {
    favourites.toggle('candela-vaniglia');

    expect(favourites.has('candela-vaniglia')).toBeTrue();
    expect(favourites.count()).toBe(1);

    favourites.toggle('candela-vaniglia');

    expect(favourites.has('candela-vaniglia')).toBeFalse();
    expect(favourites.count()).toBe(0);
  });

  // §REQ:CTLG-PRDC-DTL-2ZGCPP
  it('a favourite is still a favourite when its page is opened again after a reload', () => {
    favourites.toggle('candela-vaniglia');

    TestBed.resetTestingModule();
    const reloaded = TestBed.inject(FavouritesService);

    expect(reloaded.has('candela-vaniglia')).toBeTrue();
  });
});
