import type { Vec2 } from '../core/Math';
import { clamp } from '../core/Math';

export type ShiftDirection = 'attack' | 'defend' | 'neutral';

export type ShiftBounds = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};

export function shiftTarget(
  base: Vec2,
  direction: ShiftDirection,
  amountPx: number,
  bounds: ShiftBounds
): Vec2 {
  const dx = direction === 'attack' ? amountPx : direction === 'defend' ? -amountPx : 0;
  return {
    x: clamp(base.x + dx, bounds.minX, bounds.maxX),
    y: clamp(base.y, bounds.minY, bounds.maxY),
  };
}

export function directionFromBall(ballPos: Vec2, ownGoalX: number): ShiftDirection {
  const halfPitch = Math.abs(ballPos.x - ownGoalX) / 2;
  const threshold = halfPitch * 0.4;
  const delta = ballPos.x - ownGoalX;
  if (Math.abs(delta) < threshold) return 'neutral';
  return delta > 0 ? 'attack' : 'defend';
}
