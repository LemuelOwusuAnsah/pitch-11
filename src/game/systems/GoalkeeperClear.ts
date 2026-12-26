import type { Goalkeeper } from '../entities/Goalkeeper';
import type { Ball } from '../entities/Ball';
import { PitchWidthPx } from '../core/GameConfig';

export type ClearOutcome = 'cleared' | 'no_ball';

const CLEAR_POWER = 18;

export function clearBall(gk: Goalkeeper, ball: Ball): ClearOutcome {
  const pos = ball.position();
  const d = Math.hypot(pos.x - gk.x, pos.y - gk.y);
  if (d > 40) return 'no_ball';
  const direction = gk.side === 'left' ? 1 : -1;
  ball.kick(direction, 0, CLEAR_POWER);
  return 'cleared';
}

export function clearDirectionFor(gk: Goalkeeper, fieldWidthPx: number = PitchWidthPx): number {
  const homeThird = gk.side === 'left' ? fieldWidthPx / 3 : fieldWidthPx * 2 / 3;
  return Math.sign(homeThird - gk.x);
}
