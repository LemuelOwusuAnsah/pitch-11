import type { Ball } from '../entities/Ball';
import { PitchWidthPx, PitchHeightPx } from '../core/GameConfig';

export type PenaltySide = 'left' | 'right';

const PENALTY_DISTANCE_PX = 11 * 20;

export function penaltySpot(side: PenaltySide): { x: number; y: number } {
  const y = PitchHeightPx / 2;
  const x = side === 'left' ? PENALTY_DISTANCE_PX : PitchWidthPx - PENALTY_DISTANCE_PX;
  return { x, y };
}

export function placePenalty(ball: Ball, side: PenaltySide): void {
  const p = penaltySpot(side);
  ball.reset(p.x, p.y);
}
