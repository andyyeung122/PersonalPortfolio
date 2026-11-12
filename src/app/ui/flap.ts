import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const FRAME_MS = 45;

function prefersReducedMotion(): boolean {
  return typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Split-flap text. Screen readers get the real text once; the cells are
 * decorative and cascade character by character before landing.
 */
@Component({
  selector: 'app-flap',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"flap flap--" + variant()' },
  template: `
    <span class="sr-only">{{ text() }}</span>
    <span class="flap__cells" aria-hidden="true">
      @for (word of words(); track $index) {
        <span class="flap__word">
          @for (c of word; track $index) {
            <span class="flap__cell">{{ c }}</span>
          }
        </span>
      }
    </span>
  `,
  styleUrl: './flap.scss',
})
export class Flap {
  readonly text = input.required<string>();
  readonly variant = input<'tile' | 'row'>('row');
  /** Milliseconds before this cascade starts. */
  readonly delay = input(0);
  readonly animate = input(true);

  private readonly target = computed(() => this.text().toUpperCase());
  private readonly shown = signal<string[]>([]);
  private timer?: ReturnType<typeof setInterval>;
  private deadline?: ReturnType<typeof setTimeout>;

  /** Cells grouped by word so lines wrap between words, never inside one. */
  protected readonly words = computed(() => {
    const target = this.target();
    const shown = this.shown();
    const words: string[][] = [[]];
    for (let i = 0; i < target.length; i++) {
      if (target[i] === ' ') {
        words.push([]);
      } else {
        words[words.length - 1].push(shown[i] ?? target[i]);
      }
    }
    return words.filter((w) => w.length > 0);
  });

  constructor() {
    effect(() => {
      const target = this.target();
      const animate = this.animate();
      const delay = this.delay();
      untracked(() => this.run(target, animate, delay));
    });
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  private run(target: string, animate: boolean, delay: number): void {
    this.stop();
    const chars = [...target];

    if (!animate || prefersReducedMotion()) {
      this.shown.set(chars);
      return;
    }

    const start = performance.now() + delay;
    const settle = chars.map((_, i) => i * 26 + 140 + Math.random() * 260);
    const total = delay + Math.max(...settle);

    const tick = () => {
      const elapsed = performance.now() - start;
      let done = true;
      const next = chars.map((c, i) => {
        if (c === ' ' || elapsed >= settle[i]) return c;
        done = false;
        if (elapsed < i * 26) return ' ';
        return CHARSET[Math.floor(Math.random() * CHARSET.length)];
      });
      this.shown.set(next);
      if (done) this.stop();
    };

    this.shown.set(chars.map(() => ' '));
    this.timer = setInterval(tick, FRAME_MS);
    // Timers throttle in background tabs; the text always lands regardless.
    this.deadline = setTimeout(() => {
      this.stop();
      this.shown.set(chars);
    }, total + 300);
  }

  private stop(): void {
    clearInterval(this.timer);
    clearTimeout(this.deadline);
  }
}
