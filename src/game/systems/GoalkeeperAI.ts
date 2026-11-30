import type { Goalkeeper } from '../entities/Goalkeeper';
import type { Vec2 } from '../core/Math';
import { distance } from '../core/Math';

export type GkDecision = 'track' | 'dive' | 'hold';

const DIVE_RADIUS = 180;
const APPROACH_SPEED = 10;

export function decideGkAction(
  gk: Goalkeeper,
  ballPos: Vec2,
  ballVel: Vec2
): GkDecision {
  const speed = Math.hypot(ballVel.x, ballVel.y);
  const d = distance({ x: gk.x, y: gk.y }, ballPos);
  const movingToward =
    (gk.side === 'left' && ballVel.x < -0.5) ||
    (gk.side === 'right' && ballVel.x > 0.5);

  if (movingToward && speed > APPROACH_SPEED && d < DIVE_RADIUS) {
    return 'dive';
  }
  if (speed > 0.5 || d < 300) {
    return 'track';
  }
  return 'hold';
}
