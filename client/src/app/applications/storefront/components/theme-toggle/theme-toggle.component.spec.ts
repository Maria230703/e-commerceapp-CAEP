import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeToggleComponent } from './theme-toggle.component';
import { ThemeService } from '../../services/theme.service';

describe('ThemeToggleComponent', () => {
  let fixture: ComponentFixture<ThemeToggleComponent>;
  let button: HTMLButtonElement;
  let theme: ThemeService;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [ThemeToggleComponent] }).compileComponents();
    theme = TestBed.inject(ThemeService);
    fixture = TestBed.createComponent(ThemeToggleComponent);
    fixture.detectChanges();
    button = fixture.nativeElement.querySelector('button');
  });

  // §REQ:LYT-THM-TGGL-6FA3ZW
  it('shows a sun in day mode and a crescent moon in night mode', () => {
    expect(button.querySelector('.theme-icon-sun')).not.toBeNull();
    expect(button.querySelector('.theme-icon-moon')).toBeNull();

    button.click();
    fixture.detectChanges();

    expect(button.querySelector('.theme-icon-moon')).not.toBeNull();
    expect(button.querySelector('.theme-icon-sun')).toBeNull();
  });

  // §REQ:LYT-THM-TGGL-82GVHT
  it('toggles the mode on every tap', () => {
    button.click();
    expect(theme.theme()).toBe('dark');
    button.click();
    expect(theme.theme()).toBe('light');
  });

  // §REQ:LYT-THM-TGGL-9NK3ZT
  it('its accessible name says the action', () => {
    expect(button.getAttribute('aria-label')).toBe('Passa alla modalità notte');

    button.click();
    fixture.detectChanges();

    expect(button.getAttribute('aria-label')).toBe('Passa alla modalità giorno');
  });

  // §REQ:LYT-THM-TGGL-4B22BM
  it('is a real button, reachable and operated with the keyboard', () => {
    expect(button.tagName).toBe('BUTTON');
    expect(button.getAttribute('type')).toBe('button');
    expect(button.tabIndex).toBeGreaterThanOrEqual(0);
  });

  // §REQ:LYT-THM-TGGL-8WQKUQ
  it('has a touch area of at least 44 pixels', () => {
    const box = button.getBoundingClientRect();
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  });
});
