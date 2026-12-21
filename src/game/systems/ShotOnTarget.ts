import type { Ball } from '../entities/Ball';
import type { Goal } from '../entities/Goal';

export type OnTargetCheck = {
  onTarget: boolean;
  towardsGoal: boolean;
  aimedAtMouth: boolean;
};

export function isShotOnTarget(ball: Ball, goal: Goal): OnTargetCheck {
  const pos = ball.position();
  const vel = ball.velocity();
  const towardsGoal =
    goal.side === 'right' ? vel.x > 0.5 : vel.x < -0.5;
  if (!towardsGoal) {
    return { onTarget: false, towardsGoal: false, aimedAtMouth: false };
  }
  const speed = ball.speed();
  if (speed < 1) {
    return { onTarget: false, towardsGoal: true, aimedAtMouth: false };
  }
  const timeToLine = (goal.lineX - pos.x) / vel.x;
  if (timeToLine < 0 || timeToLine > 3) {
    return { onTarget: false, towardsGoal: true, aimedAtMouth: false };
  }
  const predictedY = pos.y + vel.y * timeToLine;
  const aimedAtMouth =
    predictedY >= goal.mouthTopY && predictedY <= goal.mouthBottomY;
  return { onTarget: aimedAtMouth, towardsGoal: true, aimedAtMouth };
}
