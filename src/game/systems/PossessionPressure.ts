import type { Player } from '../entities/Player';
import type { Ball } from '../entities/Ball';
import { distance } from '../core/Math';

export type PossessionSide = 'home' | 'away' | 'loose';

const POSSESS_DIST = 40;
const PRESSURE_DIST = 60;

export function determinePossession(
  ball: Ball,
  homePlayers: ReadonlyArray<Player>,
  awayPlayers: ReadonlyArray<Player>
): PossessionSide {
  let homeDist = Infinity;
  let awayDist = Infinity;
  for (const p of homePlayers) {
    const d = distance({ x: ball.x, y: ball.y }, { x: p.x, y: p.y });
    if (d < homeDist) homeDist = d;
  }
  for (const p of awayPlayers) {
    const d = distance({ x: ball.x, y: ball.y }, { x: p.x, y: p.y });
    if (d < awayDist) awayDist = d;
  }
  if (homeDist < POSSESS_DIST && homeDist < awayDist) return 'home';
  if (awayDist < POSSESS_DIST && awayDist < homeDist) return 'away';
  return 'loose';
}

export function underPressure(
  ball: Ball,
  team: 'home' | 'away',
  opponents: ReadonlyArray<Player>
): boolean {
  for (const p of opponents) {
    const d = distance({ x: ball.x, y: ball.y }, { x: p.x, y: p.y });
    if (d < PRESSURE_DIST) return true;
  }
  return false;
}
