import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Flap } from '../../ui/flap';
import { Icon } from '../../ui/icon';

@Component({
  selector: 'app-not-found-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Flap, Icon],
  template: `
    <section class="panel missing" aria-labelledby="missing-title">
      <h1 id="missing-title" class="missing__title"><app-flap text="Not found" variant="tile" /></h1>
      <p class="missing__text">No departures leave from this address. The page may have moved when the site was rebuilt.</p>
      <a class="btn btn--amber" routerLink="/"><app-icon name="arrow-left" /> Back to the board</a>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .missing {
      display: grid;
      justify-items: start;
      gap: 24px;
      padding: clamp(32px, 6vw, 80px) var(--gutter);
    }
    .missing__title {
      font-size: clamp(2.5rem, 7vw, 5.5rem);
      font-weight: inherit;
      line-height: 1;
    }
    .missing__text {
      max-width: 52ch;
      font-size: 1.1875rem;
      color: var(--prose);
    }
  `,
})
export class NotFoundPage {}
