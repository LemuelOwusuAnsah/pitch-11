import type { Player } from '../entities/Player';
import type { Ball } from '../entities/Ball';
import { PitchWidthPx, PitchHeightPx } from '../core/GameConfig';

export type CornerSide = 'tl' | 'tr' | 'bl' | 'br';

export function cornerTargets(side: CornerSide): {
  attackerSpot: { x: number; y: number };
  keeperLine: number;
} {
  const pad = 30;
  switch (side) {
    case 'tl':
      return { attackerSpot: { x: pad, y: pad }, keeperLine: pad + 20 };
    case 'tr':
      return { attackerSpot: { x: PitchWidthPx - pad, y: pad }, keeperLine: PitchWidthPx - pad - 20 };
    case 'bl':
      return { attackerSpot: { x: pad, y: PitchHeightPx - pad }, keeperLine: pad + 20 };
    case 'br':
      return { attackerSpot: { x: PitchWidthPx - pad, y: PitchHeightPx - pad }, keeperLine: PitchWidthPx - pad - 20 };
  }
}

export function assignCornerTakers(
  attackers: ReadonlyArray<Player>,
  ball: Ball
): { taker: Player | null; runner: Player | null } {
  let taker: Player | null = null;
  let takerDist = Infinity;
  for (const p of attackers) {
    const d = Math.hypot(ball.x - p.x, ball.y - p.y);
    if (d < takerDist) {
      takerDist = d;
      taker = p;
    }
  }
  let runner: Player | null = null;
  let runnerDist = Infinity;
  for (const p of attackers) {
    if (p === taker) continue;
    const d = Math.hypot(PitchWidthPx / 2 - p.x, PitchHeightPx / 2 - p.y);
    if (d < runnerDist) {
      runnerDist = d;
      runner = p;
    }
  }
  return { taker, runner };
}
