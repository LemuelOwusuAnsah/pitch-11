import type { Ball } from '../entities/Ball';
import type { Player } from '../entities/Player';
import { distance } from '../core/Math';

export type TackleResult = 'dispossessed' | 'no_ball' | 'out_of_range' | 'cooldown';

const TACKLE_RADIUS = 34;
const TACKLE_IMPULSE = 12;
const TACKLE_COOLDOWN_MS = 600;

export class TackleSystem {
  private lastTackleMs = 0;

  public tryTackle(tackler: Player, ball: Ball): TackleResult {
    const now = performance.now();
    if (now - this.lastTackleMs < TACKLE_COOLDOWN_MS) {
      return 'cooldown';
    }
    const pos = ball.position();
    const d = distance(pos, { x: tackler.x, y: tackler.y });
    if (d > TACKLE_RADIUS) {
      return 'out_of_range';
    }
    const dx = pos.x - tackler.x;
    const dy = pos.y - tackler.y;
    const len = Math.hypot(dx, dy);
    if (len < 0.001) return 'no_ball';
    this.lastTackleMs = now;
    ball.kick(dx, dy, TACKLE_IMPULSE);
    return 'dispossessed';
  }

  public reset(): void {
    this.lastTackleMs = 0;
  }
}
