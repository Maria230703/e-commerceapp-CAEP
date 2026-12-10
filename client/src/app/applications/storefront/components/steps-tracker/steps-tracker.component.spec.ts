import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepsTrackerComponent } from './steps-tracker.component';

describe('StepsTrackerComponent', () => {
  let fixture: ComponentFixture<StepsTrackerComponent>;
  const root = () => fixture.nativeElement as HTMLElement;

  const render = (current: number) => {
    fixture = TestBed.createComponent(StepsTrackerComponent);
    fixture.componentRef.setInput('steps', ["Trova l'ordine", 'Scegli gli articoli', 'Riepilogo', 'Conferma']);
    fixture.componentRef.setInput('current', current);
    fixture.componentRef.setInput('ariaLabel', 'Passi del reso');
    fixture.detectChanges();
  };

  beforeEach(() => TestBed.configureTestingModule({ imports: [StepsTrackerComponent] }));

  // §REQ:RTRN-RTRN-RQST-97GJWS
  it('is a list named "Passi del reso" with the four steps in order and an arrow between them', () => {
    render(0);

    expect(root().querySelector('nav')!.getAttribute('aria-label')).toBe('Passi del reso');
    expect([...root().querySelectorAll('li .step-label')].map((e) => e.textContent!.trim())).toEqual(["Trova l'ordine", 'Scegli gli articoli', 'Riepilogo', 'Conferma']);
    expect(root().querySelectorAll('.step-separator').length).toBe(3);
  });

  // §REQ:RTRN-RTRN-RQST-97GJWS
  it('marks only the current step, not by colour alone', () => {
    render(0);
    const current = root().querySelectorAll('[aria-current="step"]');

    expect(current.length).toBe(1);
    expect(current[0].textContent!.trim()).toBe("Trova l'ordine");
    expect(root().querySelector('li.is-current')).not.toBeNull();
  });

  // §REQ:RTRN-RTRN-RQST-97GJWS
  it('follows the current step as it moves', () => {
    render(1);

    expect(root().querySelector('[aria-current="step"]')!.textContent!.trim()).toBe('Scegli gli articoli');
  });

  // §REQ:RTRN-RTRN-RQST-97GJWS
  it('has no link: the other steps are muted text', () => {
    render(0);

    expect(root().querySelectorAll('a').length).toBe(0);
  });
});
