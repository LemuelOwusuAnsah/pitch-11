import type { Player } from '../entities/Player';

export type OffsideCheck = {
  attackerX: number;
  secondLastDefenderX: number;
  ballX: number;
  attackingRight: boolean;
};

export function isOffside(check: OffsideCheck): boolean {
  if (check.attackingRight) {
    const beyondBall = check.attackerX > check.ballX;
    const beyondDefenders = check.attackerX > check.secondLastDefenderX;
    return beyondBall && beyondDefenders;
  }
  const beyondBall = check.attackerX < check.ballX;
  const beyondDefenders = check.attackerX < check.secondLastDefenderX;
  return beyondBall && beyondDefenders;
}

export function secondLastDefenderX(defenders: ReadonlyArray<Player>, attackingRight: boolean): number {
  const xs = defenders.map((d) => d.x).sort((a, b) => (attackingRight ? b - a : a - b));
  return xs[1] ?? (attackingRight ? 0 : Number.MAX_SAFE_INTEGER);
}
