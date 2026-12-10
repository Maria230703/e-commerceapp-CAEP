import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Steps of a flow written as "A → B → C": the current one is bold and marked for screen readers, the others are muted
 * text, never links.
 * §REQ:RTRN-RTRN-RQST-97GJWS
 */
@Component({
  selector: 'storefront-steps-tracker',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="steps" [attr.aria-label]="ariaLabel()">
      <ol class="steps-list">
        @for (step of steps(); track $index) {
          <li class="step" [class.is-current]="$index === current()">
            <span class="step-label" [attr.aria-current]="$index === current() ? 'step' : null">{{ step }}</span>
            @if ($index < steps().length - 1) {
              <span class="step-separator" aria-hidden="true">→</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: `
    :host { display: block; }
    .steps-list { display: flex; flex-wrap: wrap; align-items: center; gap: 0 12px; margin: 0; padding: 0; list-style: none; }
    .step { display: inline-flex; align-items: center; gap: 12px; color: var(--muted); }
    .step.is-current { color: var(--text); font-weight: 700; }
    .step-label { display: inline-flex; align-items: center; min-height: 44px; color: inherit; font-size: 1.1rem; }
    .step-separator { color: var(--muted); font-size: 1.1rem; }
  `,
})
export class StepsTrackerComponent {
  /** Names of the steps, in order. */
  public readonly steps = input.required<string[]>();
  /** Index of the current step. */
  public readonly current = input.required<number>();
  /** Name of the list for screen readers. */
  public readonly ariaLabel = input('Passi');
}
