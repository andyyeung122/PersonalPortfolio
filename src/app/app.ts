import { ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Icon } from './ui/icon';
import { Connections } from './ui/connections';
import { PROFILE } from './data/profile';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icon, Connections],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly profile = PROFILE;
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  constructor() {
    // Move focus to the new page on route changes (not on first load or
    // fragment jumps) so keyboard and screen-reader users start at the top.
    let first = true;
    inject(Router)
      .events.pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((e) => {
        if (first) {
          first = false;
          return;
        }
        if (!e.urlAfterRedirects.includes('#')) {
          this.main().nativeElement.focus({ preventScroll: true });
        }
      });
  }

  protected skipToMain(event: Event): void {
    event.preventDefault();
    const main = this.main().nativeElement;
    main.focus();
    main.scrollIntoView();
  }
}
