import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CASE_STUDIES, findCaseStudy } from '../../data/case-studies';
import { Flap } from '../../ui/flap';
import { Icon } from '../../ui/icon';
import { NotFoundPage } from '../not-found/not-found';

@Component({
  selector: 'app-case-study-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Flap, Icon, NotFoundPage],
  templateUrl: './case-study.html',
  styleUrl: './case-study.scss',
})
export class CaseStudyPage {
  /** Bound from the :slug route parameter. */
  readonly slug = input<string>();

  protected readonly study = computed(() => findCaseStudy(this.slug()));

  protected readonly next = computed(() => {
    const i = CASE_STUDIES.findIndex((s) => s.slug === this.slug());
    return i < 0 ? undefined : CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
  });
}
