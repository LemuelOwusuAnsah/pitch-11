import type { Ball } from '../entities/Ball';
import { PitchWidthPx, PitchHeightPx } from '../core/GameConfig';

export type CornerPosition = 'tl' | 'tr' | 'bl' | 'br';

export function nearestCorner(x: number, y: number): CornerPosition {
  const left = x < PitchWidthPx / 2;
  const top = y < PitchHeightPx / 2;
  if (top && left) return 'tl';
  if (top && !left) return 'tr';
  if (!top && left) return 'bl';
  return 'br';
}

export function cornerPoint(pos: CornerPosition): { x: number; y: number } {
  const pad = 20;
  switch (pos) {
    case 'tl': return { x: pad, y: pad };
    case 'tr': return { x: PitchWidthPx - pad, y: pad };
    case 'bl': return { x: pad, y: PitchHeightPx - pad };
    case 'br': return { x: PitchWidthPx - pad, y: PitchHeightPx - pad };
  }
}

export function placeCorner(ball: Ball, pos: CornerPosition): void {
  const p = cornerPoint(pos);
  ball.reset(p.x, p.y);
}
