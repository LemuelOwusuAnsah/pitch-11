import type { Player } from '../entities/Player';
import type { Vec2 } from '../core/Math';

export type PassTarget = {
  player: Player;
  distancePx: number;
  angleRad: number;
};

export function findPassTarget(
  from: Vec2,
  aim: Vec2,
  teammates: ReadonlyArray<Player>,
  exclude: Player,
  maxRadiusPx: number,
  coneHalfRad: number
): Player | null {
  const aimDx = aim.x - from.x;
  const aimDy = aim.y - from.y;
  const aimLen = Math.hypot(aimDx, aimDy);
  if (aimLen < 0.001) return null;
  const aimNorm = { x: aimDx / aimLen, y: aimDy / aimLen };

  let best: PassTarget | null = null;
  for (const p of teammates) {
    if (p === exclude) continue;
    const dx = p.x - from.x;
    const dy = p.y - from.y;
    const d = Math.hypot(dx, dy);
    if (d < 1 || d > maxRadiusPx) continue;
    const nx = dx / d;
    const ny = dy / d;
    const dot = nx * aimNorm.x + ny * aimNorm.y;
    const angle = Math.acos(Math.min(1, Math.max(-1, dot)));
    if (angle > coneHalfRad) continue;
    const score = angle + d * 0.001;
    if (!best || score < best.angleRad + best.distancePx * 0.001) {
      best = { player: p, distancePx: d, angleRad: angle };
    }
  }
  return best ? best.player : null;
}

export function countInCone(
  from: Vec2,
  aim: Vec2,
  teammates: ReadonlyArray<Player>,
  exclude: Player,
  maxRadiusPx: number,
  coneHalfRad: number
): number {
  const aimDx = aim.x - from.x;
  const aimDy = aim.y - from.y;
  const aimLen = Math.hypot(aimDx, aimDy);
  if (aimLen < 0.001) return 0;
  const aimNorm = { x: aimDx / aimLen, y: aimDy / aimLen };
  let count = 0;
  for (const p of teammates) {
    if (p === exclude) continue;
    const dx = p.x - from.x;
    const dy = p.y - from.y;
    const d = Math.hypot(dx, dy);
    if (d < 1 || d > maxRadiusPx) continue;
    const dot = (dx / d) * aimNorm.x + (dy / d) * aimNorm.y;
    const angle = Math.acos(Math.min(1, Math.max(-1, dot)));
    if (angle <= coneHalfRad) count += 1;
  }
  return count;
}
