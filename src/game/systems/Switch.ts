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

export function findNearestByPosition<T extends { x: number; y: number }>(
  items: ReadonlyArray<T>,
  point: Vec2,
  exclude?: T
): T | null {
  let best: T | null = null;
  let bestDist = Infinity;
  for (const it of items) {
    if (exclude && it === exclude) continue;
    const d = distance({ x: it.x, y: it.y }, point);
    if (d < bestDist) {
      bestDist = d;
      best = it;
    }
  }
  return best;
}

export function isSameTeam(a: Player, b: Player): boolean {
  return a.team === b.team;
}
