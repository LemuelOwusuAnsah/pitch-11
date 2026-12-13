import type { Goalkeeper } from '../entities/Goalkeeper';
import type { Ball } from '../entities/Ball';

export type DiveReach = {
  canReach: boolean;
  neededX: number;
  neededY: number;
};

export function predictIntercept(
  gk: Goalkeeper,
  ball: Ball,
  ballVelX: number,
  ballVelY: number,
  gkLineX: number
): DiveReach {
  if (Math.abs(ballVelX) < 0.01) {
    return { canReach: false, neededX: 0, neededY: 0 };
  }
  const timeToLine = (gkLineX - ball.x) / ballVelX;
  if (timeToLine < 0 || timeToLine > 1.5) {
    return { canReach: false, neededX: 0, neededY: 0 };
  }
  const interceptY = ball.y + ballVelY * timeToLine;
  const neededY = interceptY - gk.y;
  const canReach = Math.abs(neededY) < 80;
  return { canReach, neededX: gkLineX, neededY: interceptY };
}
