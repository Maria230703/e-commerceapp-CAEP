import { TestBed } from '@angular/core/testing';
import { SiteFooterComponent } from './site-footer.component';
import { StoreNavigationService } from '../../services/store-navigation.service';

describe('SiteFooterComponent', () => {
  let nav: jasmine.SpyObj<StoreNavigationService>;

  const render = (landing: boolean, returnLink = false) => {
    const fixture = TestBed.createComponent(SiteFooterComponent);
    fixture.componentRef.setInput('landing', landing);
    fixture.componentRef.setInput('returnLink', returnLink);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  beforeEach(() => {
    nav = jasmine.createSpyObj('StoreNavigationService', ['toReturnsInfo', 'toReturnRequest']);
    nav.toReturnsInfo.and.resolveTo(true);
    nav.toReturnRequest.and.resolveTo(true);
    TestBed.configureTestingModule({ imports: [SiteFooterComponent], providers: [{ provide: StoreNavigationService, useValue: nav }] });
  });

  // §REQ:LYT-HDR-AND-LYT-35G6TP
  it('closes the home page with the purpose notice', () => {
    const text = render(true).querySelector('[data-test="notice"]')?.textContent ?? '';
    expect(text).toContain('Il sito è stato realizzato a scopo formativo e di creazione di un portfolio personale.');
    expect(text).toContain('Nessun acquisto reale può essere effettuato.');
  });

  // §REQ:LYT-HDR-AND-LYT-35G6TP
  it('shows both links "Resi e recesso" and "Richiedi un reso" on the home page', () => {
    const links = [...render(true).querySelectorAll('a')].map((a) => a.textContent?.trim());
    expect(links).toEqual(['Resi e recesso', 'Richiedi un reso']);
  });

  // §REQ:LYT-HDR-AND-LYT-35G6TP §REQ:RTRN-INFO-9E45R4
  it('shows only "Resi e recesso" on the other pages, the information page included', () => {
    const links = [...render(false).querySelectorAll('a')].map((a) => a.textContent?.trim());
    expect(links).toEqual(['Resi e recesso']);
  });

  // §REQ:FVRT-OVRV-2TC9QW §REQ:RTRN-RTRN-RQST-7FR54D §REQ:LYT-HDR-AND-LYT-35G6TP
  it('shows both links without the purpose notice on the Preferiti and the request pages', () => {
    const root = render(false, true);

    expect([...root.querySelectorAll('a')].map((a) => a.textContent?.trim())).toEqual(['Resi e recesso', 'Richiedi un reso']);
    expect(root.querySelector('[data-test="notice"]')).toBeNull();
  });

  // §REQ:RTRN-RTRN-RQST-7FR54D §REQ:RTRN-INFO-9E45R4
  it('opens the information page from "Resi e recesso" without following the address', () => {
    const link = render(true).querySelectorAll('a')[0];
    const event = new MouseEvent('click', { cancelable: true, bubbles: true });

    link.dispatchEvent(event);

    expect(nav.toReturnsInfo).toHaveBeenCalled();
    expect(event.defaultPrevented).toBeTrue();
  });

  // §REQ:RTRN-RTRN-RQST-7FR54D
  it('opens step 1 from "Richiedi un reso"', () => {
    render(true).querySelectorAll('a')[1].click();

    expect(nav.toReturnRequest).toHaveBeenCalled();
  });

  // §REQ:LYT-HDR-AND-LYT-35G6TP
  it('shows the notice on the home page only', () => {
    expect(render(false).querySelector('[data-test="notice"]')).toBeNull();
  });
});
