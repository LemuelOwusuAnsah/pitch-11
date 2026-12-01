import type { Player } from '../entities/Player';
import type { Vec2 } from '../core/Math';
import { distance } from '../core/Math';

export function findSwitchTarget(
  players: ReadonlyArray<Player>,
  current: Player,
  ballPos: Vec2
): Player | null {
  let best: Player | null = null;
  let bestDist = Infinity;
  for (const p of players) {
    if (p === current) continue;
    const d = distance({ x: p.x, y: p.y }, ballPos);
    if (d < bestDist) {
      bestDist = d;
      best = p;
    }
  }
  return best;
}

export function nearestToBall(
  players: ReadonlyArray<Player>,
  ballPos: Vec2
): Player | null {
  let best: Player | null = null;
  let bestDist = Infinity;
  for (const p of players) {
    const d = distance({ x: p.x, y: p.y }, ballPos);
    if (d < bestDist) {
      bestDist = d;
      best = p;
    }
  }
  return best;
}
