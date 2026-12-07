import type { Ball } from '../entities/Ball';
import { PitchWidthPx, PitchHeightPx } from '../core/GameConfig';

export type Touchline = 'top' | 'bottom';

export function detectTouchline(ball: Ball): Touchline | null {
  if (ball.y <= 0) return 'top';
  if (ball.y >= PitchHeightPx) return 'bottom';
  return null;
}

export function placeThrowIn(ball: Ball, line: Touchline, x: number): void {
  const y = line === 'top' ? 6 : PitchHeightPx - 6;
  const clampedX = Math.max(60, Math.min(PitchWidthPx - 60, x));
  ball.reset(clampedX, y);
}
