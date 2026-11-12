import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../data/profile';
import { Icon } from './icon';

/** Contact board: the same on every page, so contact is never more than one jump away. */
@Component({
  selector: 'app-connections',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <footer class="panel connections" aria-labelledby="connections-title">
      <h2 id="connections-title" class="connections__title">Connections</h2>
      <ul class="connections__list">
        <li>
          <span class="board-label">Email</span>
          <a [href]="'mailto:' + p.email">{{ p.email }}</a>
        </li>
        <li>
          <span class="board-label">Phone</span>
          <a [href]="'tel:+1' + p.phone.replaceAll('-', '')">{{ p.phone }}</a>
        </li>
        <li>
          <span class="board-label">GitHub</span>
          <a [href]="p.github" target="_blank" rel="noopener">
            github.com/andyyeung122 <app-icon name="external" /><span class="sr-only">(opens in a new tab)</span>
          </a>
        </li>
        <li>
          <span class="board-label">LinkedIn</span>
          <a [href]="p.linkedin" target="_blank" rel="noopener">
            linkedin.com/in/andy-yeung <app-icon name="external" /><span class="sr-only">(opens in a new tab)</span>
          </a>
        </li>
        <li>
          <span class="board-label">Resume</span>
          <a routerLink="/resume">View or download the PDF <app-icon name="arrow-right" /></a>
        </li>
      </ul>
      <p class="connections__base">{{ p.name }} · {{ p.city }}</p>
    </footer>
  `,
  styles: `
    :host {
      display: block;
    }
    .connections {
      padding: clamp(24px, 3vw, 40px) var(--gutter) 20px;
    }
    .connections__title {
      font-family: var(--font-board);
      font-size: clamp(1.75rem, 3vw, 2.5rem);
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      line-height: 1.1;
      margin-bottom: 20px;
    }
    .connections__list {
      margin: 0;
      padding: 0;
      list-style: none;
      border-top: 1px solid var(--steel-700);
    }
    li {
      display: grid;
      grid-template-columns: minmax(110px, 180px) 1fr;
      align-items: center;
      gap: 4px 24px;
      min-height: 56px;
      padding-block: 8px;
      border-bottom: 1px solid var(--steel-700);
    }
    a {
      display: inline-flex;
      align-items: center;
      gap: 0.4em;
      width: fit-content;
      min-height: 44px;
      font-size: 1.125rem;
      text-decoration-color: var(--steel-500);
      overflow-wrap: anywhere;
    }
    a:hover {
      color: var(--amber);
      text-decoration-color: var(--amber);
    }
    .connections__base {
      margin-top: 24px;
      font-family: var(--font-board);
      font-size: 0.9375rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--dim);
    }
    @media (max-width: 560px) {
      li {
        grid-template-columns: 1fr;
        padding-block: 12px;
      }
    }
  `,
})
export class Connections {
  protected readonly p = PROFILE;
}
