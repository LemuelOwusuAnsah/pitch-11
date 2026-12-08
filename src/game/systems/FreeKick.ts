import type { Ball } from '../entities/Ball';
import type { Player } from '../entities/Player';

export type FreeKickType = 'direct' | 'indirect';

export type FreeKick = {
  type: FreeKickType;
  x: number;
  y: number;
};

const WALL_DISTANCE_PX = 9.15 * 20;

export function placeFreeKick(ball: Ball, kick: FreeKick): void {
  ball.reset(kick.x, kick.y);
}

export function spaceWall(
  defenders: ReadonlyArray<Player>,
  ballPos: { x: number; y: number },
  wallDir: { x: number; y: number }
): void {
  const len = Math.hypot(wallDir.x, wallDir.y);
  if (len < 0.001) return;
  const nx = wallDir.x / len;
  const ny = wallDir.y / len;
  const baseX = ballPos.x + nx * WALL_DISTANCE_PX;
  const baseY = ballPos.y + ny * WALL_DISTANCE_PX;
  const perpX = -ny;
  const perpY = nx;
  const spacing = 26;
  const count = Math.min(defenders.length, 4);
  for (let i = 0; i < count; i++) {
    const d = defenders[i];
    if (!d) continue;
    const offset = (i - (count - 1) / 2) * spacing;
    d.sprite.setPosition(baseX + perpX * offset, baseY + perpY * offset);
    d.sprite.setVelocity(0, 0);
  }
}
