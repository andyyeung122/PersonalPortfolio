import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName = 'arrow-right' | 'arrow-left' | 'external' | 'download';

const PATHS: Record<IconName, string[]> = {
  'arrow-right': ['M5 12h14', 'M13 6l6 6-6 6'],
  'arrow-left': ['M19 12H5', 'M11 6l-6 6 6 6'],
  external: ['M7 17L17 7', 'M9 7h8v8'],
  download: ['M12 4v11', 'M7 10l5 5 5-5', 'M5 20h14'],
};

/** Decorative stroke icons drawn on one 24px grid with one stroke weight. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 24 24" focusable="false">
      @for (d of paths(); track d) {
        <path [attr.d]="d" />
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-block;
      width: 1em;
      height: 1em;
      flex: none;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.75;
      stroke-linecap: square;
      stroke-linejoin: miter;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected paths = () => PATHS[this.name()];
}
