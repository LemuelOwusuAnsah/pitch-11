import type { Goalkeeper } from '../entities/Goalkeeper';
import type { Ball } from '../entities/Ball';
import { distance } from '../core/Math';

export type CatchResult = 'caught' | 'missed' | 'too_fast';

const CATCH_RADIUS = 30;
const MAX_CATCH_SPEED = 7;

export function tryCatch(gk: Goalkeeper, ball: Ball): CatchResult {
  const pos = ball.position();
  const d = distance({ x: gk.x, y: gk.y }, pos);
  if (d > CATCH_RADIUS) return 'missed';
  const speed = ball.speed();
  if (speed > MAX_CATCH_SPEED) return 'too_fast';
  ball.reset(gk.x, gk.y);
  return 'caught';
}

export function holdBall(gk: Goalkeeper, ball: Ball, ms: number): void {
  ball.reset(gk.x, gk.y);
  void ms;
}
