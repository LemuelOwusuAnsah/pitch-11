import type { Ball } from '../entities/Ball';
import type { Player } from '../entities/Player';
import type { Vec2 } from '../core/Math';
import { distance } from '../core/Math';

export type KickOutcome = 'kicked' | 'out_of_range';

export function tryKick(
  ball: Ball,
  player: Player,
  aim: Vec2,
  power: number,
  possessionRadiusPx: number
): KickOutcome {
  const d = distance({ x: ball.x, y: ball.y }, { x: player.x, y: player.y });
  if (d > possessionRadiusPx) {
    return 'out_of_range';
  }
  ball.kick(aim.x - player.x, aim.y - player.y, power);
  return 'kicked';
}

export function aimedKick(
  ball: Ball,
  player: Player,
  target: Vec2,
  power: number,
  possessionRadiusPx: number
): KickOutcome {
  const d = distance({ x: ball.x, y: ball.y }, { x: player.x, y: player.y });
  if (d > possessionRadiusPx) {
    return 'out_of_range';
  }
  ball.kick(target.x - ball.x, target.y - ball.y, power);
  return 'kicked';
}
