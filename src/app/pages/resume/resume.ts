import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../../data/profile';
import { Flap } from '../../ui/flap';
import { Icon } from '../../ui/icon';

@Component({
  selector: 'app-resume-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Flap, Icon],
  template: `
    <section class="panel resume" aria-labelledby="resume-title">
      <div class="resume__head">
        <h1 id="resume-title" class="resume__title"><app-flap text="Resume" variant="tile" /></h1>
        <div class="resume__actions">
          <a class="btn btn--solid" [href]="p.resumePdf" download="Andy_Yeung_Resume.pdf">
            <app-icon name="download" /> Download PDF
          </a>
          <a class="btn" [href]="p.resumePdf" target="_blank" rel="noopener">
            Open in a new tab <app-icon name="external" />
          </a>
        </div>
      </div>

      <object class="resume__doc" data="assets/pdf/Andy_Yeung_Resume.pdf" type="application/pdf" aria-label="Andy Yeung's resume (PDF)">
        <p class="resume__fallback">
          This browser can't show the PDF here. Use Download PDF above to read it.
        </p>
      </object>
      <p class="resume__phone-note">
        PDFs are easier to read in your phone's own viewer. Use Download PDF or open it in a new tab.
      </p>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .resume {
      padding: clamp(20px, 3vw, 36px) var(--gutter) clamp(24px, 3vw, 40px);
    }
    .resume__head {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      justify-content: space-between;
      gap: 20px 32px;
      margin-bottom: clamp(20px, 3vw, 32px);
    }
    .resume__title {
      font-size: clamp(2.5rem, 6vw, 5rem);
      font-weight: inherit;
      line-height: 1;
    }
    .resume__actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .resume__doc {
      display: block;
      width: 100%;
      height: min(1100px, 82vh);
      background: var(--steel-700);
      border: 2px solid var(--steel-700);
    }
    .resume__fallback,
    .resume__phone-note {
      padding: 20px;
      font-size: 1.0625rem;
      color: var(--prose);
    }
    .resume__phone-note {
      display: none;
      padding: 0;
      max-width: 52ch;
    }
    @media (max-width: 720px) {
      .resume__doc {
        display: none;
      }
      .resume__phone-note {
        display: block;
      }
    }
  `,
})
export class ResumePage {
  protected readonly p = PROFILE;
}
