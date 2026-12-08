import type { Player } from '../entities/Player';
import type { Ball } from '../entities/Ball';
import { distance } from '../core/Math';

export type FoulKind = 'none' | 'push' | 'slide';

export type FoulEvent = {
  kind: FoulKind;
  offenderId: string;
  victimId: string | null;
  atX: number;
  atY: number;
};

const MIN_DISTANCE_PX = 20;
const MIN_SPEED_FOR_FOUL = 4;

export function detectFoul(
  attacker: Player,
  defender: Player,
  ball: Ball,
  attackerSpeed: number
): FoulEvent | null {
  if (attackerSpeed < MIN_SPEED_FOR_FOUL) return null;
  const d = distance({ x: attacker.x, y: attacker.y }, { x: defender.x, y: defender.y });
  if (d > MIN_DISTANCE_PX) return null;
  const ballClose = distance({ x: ball.x, y: ball.y }, { x: defender.x, y: defender.y }) < 40;
  if (!ballClose) return null;
  return {
    kind: 'push',
    offenderId: 'attacker',
    victimId: 'defender',
    atX: defender.x,
    atY: defender.y,
  };
}
