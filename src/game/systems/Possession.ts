import type { Vec2 } from '../core/Math';
import { distance } from '../core/Math';

export type PossessionCandidate = {
  id: string;
  team: 'home' | 'away';
  pos: Vec2;
};

export type Possessor = {
  playerId: string;
  team: 'home' | 'away';
  distancePx: number;
};

export function findNearest(
  ballPos: Vec2,
  candidates: ReadonlyArray<PossessionCandidate>
): Possessor | null {
  let best: Possessor | null = null;
  for (const c of candidates) {
    const d = distance(ballPos, c.pos);
    if (!best || d < best.distancePx) {
      best = { playerId: c.id, team: c.team, distancePx: d };
    }
  }
  return best;
}

export function findPossessor(
  ballPos: Vec2,
  candidates: ReadonlyArray<PossessionCandidate>,
  captureRadiusPx: number
): Possessor | null {
  const nearest = findNearest(ballPos, candidates);
  if (!nearest) return null;
  if (nearest.distancePx > captureRadiusPx) return null;
  return nearest;
}
