import type { Player } from '../entities/Player';
import type { Ball } from '../entities/Ball';

export type ThroughTarget = {
  player: Player;
  runX: number;
  runY: number;
};

export function pickThroughTarget(
  ball: Ball,
  teammates: ReadonlyArray<Player>,
  exclude: Player,
  attackingRight: boolean
): ThroughTarget | null {
  let best: Player | null = null;
  let bestScore = -Infinity;
  for (const p of teammates) {
    if (p === exclude) continue;
    const ahead = attackingRight ? p.x - ball.x : ball.x - p.x;
    if (ahead < 40) continue;
    const score = ahead - Math.abs(p.y - ball.y) * 0.5;
    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  }
  if (!best) return null;
  const runX = best.x + (attackingRight ? 80 : -80);
  const runY = best.y + (best.y < ball.y ? -60 : 60);
  return { player: best, runX, runY };
}
