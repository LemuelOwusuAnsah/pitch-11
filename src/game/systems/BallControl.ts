import type { Ball } from '../entities/Ball';
import type { Player } from '../entities/Player';
import { distance } from '../core/Math';

export type ControlResult = 'controlled' | 'loose';

const CONTROL_RADIUS = 36;
const DRIBBLE_OFFSET = 20;

export function tryControl(ball: Ball, player: Player): ControlResult {
  const d = distance({ x: ball.x, y: ball.y }, { x: player.x, y: player.y });
  if (d > CONTROL_RADIUS) return 'loose';
  const dx = ball.x - player.x;
  const dy = ball.y - player.y;
  const len = Math.hypot(dx, dy);
  if (len < 0.01) return 'controlled';
  const targetX = player.x + (dx / len) * DRIBBLE_OFFSET;
  const targetY = player.y + (dy / len) * DRIBBLE_OFFSET;
  ball.sprite.setPosition(
    ball.x + (targetX - ball.x) * 0.2,
    ball.y + (targetY - ball.y) * 0.2
  );
  return 'controlled';
}

export function isBallWithin(ball: Ball, player: Player, radius: number): boolean {
  return distance({ x: ball.x, y: ball.y }, { x: player.x, y: player.y }) <= radius;
}
