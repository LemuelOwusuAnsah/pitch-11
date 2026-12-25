import type { Ball } from '../entities/Ball';
import type { Player } from '../entities/Player';
import { PitchWidthPx, PitchHeightPx } from '../core/GameConfig';
import { distance } from '../core/Math';

export type Touchline = 'top' | 'bottom';

export function detectTouchline(ball: Ball): Touchline | null {
  const pos = ball.position();
  if (pos.y <= 0) return 'top';
  if (pos.y >= PitchHeightPx) return 'bottom';
  return null;
}

export function placeThrowIn(ball: Ball, line: Touchline, x: number): void {
  const y = line === 'top' ? 6 : PitchHeightPx - 6;
  const clampedX = Math.max(60, Math.min(PitchWidthPx - 60, x));
  ball.reset(clampedX, y);
}

export function throwInTaker(
  ball: Ball,
  players: ReadonlyArray<Player>
): Player | null {
  const pos = ball.position();
  let best: Player | null = null;
  let bestDist = Infinity;
  for (const p of players) {
    const d = distance(pos, { x: p.x, y: p.y });
    if (d < bestDist) {
      bestDist = d;
      best = p;
    }
  }
  return best;
}

export function isThrowInSituation(ball: Ball): {
  isThrowIn: boolean;
  line: Touchline | null;
  x: number;
} {
  const line = detectTouchline(ball);
  if (!line) return { isThrowIn: false, line: null, x: 0 };
  return { isThrowIn: true, line, x: ball.x };
}
