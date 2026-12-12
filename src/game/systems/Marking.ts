import type { Player } from '../entities/Player';
import type { Vec2 } from '../core/Math';
import { distance } from '../core/Math';

export type Mark = {
  defender: Player;
  attacker: Player;
  distancePx: number;
};

export function assignMarks(
  defenders: ReadonlyArray<Player>,
  attackers: ReadonlyArray<Player>
): Mark[] {
  const used = new Set<Player>();
  const marks: Mark[] = [];

  for (const defender of defenders) {
    let best: Player | null = null;
    let bestDist = Infinity;
    for (const attacker of attackers) {
      if (used.has(attacker)) continue;
      const d = distance(
        { x: defender.x, y: defender.y },
        { x: attacker.x, y: attacker.y }
      );
      if (d < bestDist) {
        bestDist = d;
        best = attacker;
      }
    }
    if (best) {
      used.add(best);
      marks.push({ defender, attacker: best, distancePx: bestDist });
    }
  }
  return marks;
}

export function markTargetPos(mark: Mark, offsetPx: number = 20): Vec2 {
  return {
    x: mark.attacker.x - offsetPx,
    y: mark.attacker.y,
  };
}
