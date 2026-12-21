import type { Goalkeeper } from '../entities/Goalkeeper';
import type { Ball } from '../entities/Ball';
import { distance } from '../core/Math';

export type GkDecision = 'track' | 'dive' | 'hold';

const DIVE_RADIUS = 180;
const APPROACH_SPEED = 10;

export function decideGkAction(gk: Goalkeeper, ball: Ball): GkDecision {
  const pos = ball.position();
  const vel = ball.velocity();
  const speed = ball.speed();
  const d = distance({ x: gk.x, y: gk.y }, pos);
  const movingToward =
    (gk.side === 'left' && vel.x < -0.5) ||
    (gk.side === 'right' && vel.x > 0.5);

  if (movingToward && speed > APPROACH_SPEED && d < DIVE_RADIUS) {
    return 'dive';
  }
  if (speed > 0.5 || d < 300) {
    return 'track';
  }
  return 'hold';
}
