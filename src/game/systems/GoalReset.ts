import type { Ball } from '../entities/Ball';
import type { Player } from '../entities/Player';
import type { Goalkeeper } from '../entities/Goalkeeper';

export type ResetInput = {
  ball: Ball;
  homePlayers: ReadonlyArray<Player>;
  awayPlayers: ReadonlyArray<Player>;
  homeSlots: ReadonlyArray<{ pos: { x: number; y: number } }>;
  awaySlots: ReadonlyArray<{ pos: { x: number; y: number } }>;
  homeGk: Goalkeeper;
  awayGk: Goalkeeper;
  center: { x: number; y: number };
};

export function resetForKickoff(input: ResetInput): void {
  const { ball, homePlayers, awayPlayers, homeSlots, awaySlots, homeGk, awayGk, center } = input;
  ball.reset(center.x, center.y);

  for (let i = 0; i < homePlayers.length; i++) {
    const p = homePlayers[i];
    const slot = homeSlots[i];
    if (!p || !slot) continue;
    p.sprite.setPosition(slot.pos.x, slot.pos.y);
    p.sprite.setVelocity(0, 0);
    p.sprite.setAngularVelocity(0);
    p.update();
  }

  for (let i = 0; i < awayPlayers.length; i++) {
    const p = awayPlayers[i];
    const slot = awaySlots[i];
    if (!p || !slot) continue;
    p.sprite.setPosition(slot.pos.x, slot.pos.y);
    p.sprite.setVelocity(0, 0);
    p.sprite.setAngularVelocity(0);
    p.update();
  }

  homeGk.reset();
  awayGk.reset();
}
