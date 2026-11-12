import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findLiveApp } from '../../data/apps';
import { Flap } from '../../ui/flap';
import { Icon } from '../../ui/icon';
import { NotFoundPage } from '../not-found/not-found';

@Component({
  selector: 'app-app-detail-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Flap, Icon, NotFoundPage],
  templateUrl: './app-detail.html',
  styleUrl: './app-detail.scss',
})
export class AppDetailPage {
  /** Bound from the :slug route parameter. */
  readonly slug = input<string>();

  protected readonly app = computed(() => findLiveApp(this.slug()));
}
