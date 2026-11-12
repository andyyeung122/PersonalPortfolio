import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BOARD, STATUS_LABEL } from '../../data/board';
import { PROFILE, SKILLS } from '../../data/profile';
import { Flap } from '../../ui/flap';
import { Icon } from '../../ui/icon';

// The full row cascade plays once per visit; later returns only re-flip the name.
let cascadePlayed = false;

@Component({
  selector: 'app-board-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Flap, Icon],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class BoardPage {
  protected readonly profile = PROFILE;
  protected readonly skills = SKILLS;
  protected readonly groups = BOARD;
  protected readonly statusLabel = STATUS_LABEL;
  protected readonly cascade = !cascadePlayed;

  /** Stagger rows top to bottom across all groups. */
  protected readonly rowDelay = new Map(
    BOARD.flatMap((g) => g.rows).map((row, i) => [row, 420 + i * 90] as const),
  );

  constructor() {
    cascadePlayed = true;
  }
}
