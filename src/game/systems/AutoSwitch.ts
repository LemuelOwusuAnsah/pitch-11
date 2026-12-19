import type { Player } from '../entities/Player';
import type { Ball } from '../entities/Ball';

export type SwitchTrigger = 'manual' | 'possession-lost' | 'ball-loose' | 'none';

const POSSESSION_RADIUS = 42;

export function shouldAutoSwitch(
  active: Player,
  ball: Ball,
  teammates: ReadonlyArray<Player>
): Player | null {
  let nearest: Player | null = null;
  let nearestDist = Infinity;
  for (const p of teammates) {
    const d = Math.hypot(ball.x - p.x, ball.y - p.y);
    if (d < nearestDist) {
      nearestDist = d;
      nearest = p;
    }
  }
  if (!nearest) return null;
  const activeDist = Math.hypot(ball.x - active.x, ball.y - active.y);
  if (nearest === active) return null;
  if (activeDist > POSSESSION_RADIUS && nearestDist < POSSESSION_RADIUS) {
    return nearest;
  }
  return null;
}
