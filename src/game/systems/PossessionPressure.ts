import type { Player } from '../entities/Player';
import type { Ball } from '../entities/Ball';
import { distance } from '../core/Math';

export type PossessionSide = 'home' | 'away' | 'loose';

const POSSESS_DIST = 40;
const PRESSURE_DIST = 60;
const CONTEST_DIST = 30;

export function determinePossession(
  ball: Ball,
  homePlayers: ReadonlyArray<Player>,
  awayPlayers: ReadonlyArray<Player>
): PossessionSide {
  const pos = ball.position();
  let homeDist = Infinity;
  let awayDist = Infinity;
  for (const p of homePlayers) {
    const d = distance(pos, { x: p.x, y: p.y });
    if (d < homeDist) homeDist = d;
  }
  for (const p of awayPlayers) {
    const d = distance(pos, { x: p.x, y: p.y });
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
  const pos = ball.position();
  for (const p of opponents) {
    const d = distance(pos, { x: p.x, y: p.y });
    if (d < PRESSURE_DIST) return true;
  }
  return false;
}

export function contested(
  ball: Ball,
  homePlayers: ReadonlyArray<Player>,
  awayPlayers: ReadonlyArray<Player>
): boolean {
  const pos = ball.position();
  const homeClose = homePlayers.some((p) => distance(pos, { x: p.x, y: p.y }) < CONTEST_DIST);
  const awayClose = awayPlayers.some((p) => distance(pos, { x: p.x, y: p.y }) < CONTEST_DIST);
  return homeClose && awayClose;
}
