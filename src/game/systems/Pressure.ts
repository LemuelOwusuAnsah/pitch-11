import type { Player } from '../entities/Player';
import type { Vec2 } from '../core/Math';
import { distance } from '../core/Math';

export type PressureResult = {
  pressureScore: number;
  nearestDefenderDist: number;
  defendersWithin30: number;
};

const PRESSURE_RADIUS = 90;

export function measurePressure(
  ballPos: Vec2,
  defenders: ReadonlyArray<Player>
): PressureResult {
  let nearestDist = Infinity;
  let within30 = 0;
  for (const d of defenders) {
    const dist = distance(ballPos, { x: d.x, y: d.y });
    if (dist < nearestDist) nearestDist = dist;
    if (dist < 30) within30 += 1;
  }
  let score = 0;
  if (nearestDist < PRESSURE_RADIUS) {
    score = 1 - nearestDist / PRESSURE_RADIUS;
  }
  score += within30 * 0.15;
  return {
    pressureScore: Math.min(1, score),
    nearestDefenderDist: nearestDist,
    defendersWithin30: within30,
  };
}
