export type StaminaState = {
  current: number;
  max: number;
  drainPerSec: number;
  regenPerSec: number;
};

export function createStamina(max: number, drainPerSec: number, regenPerSec: number): StaminaState {
  return { current: max, max, drainPerSec, regenPerSec };
}

export function tickStamina(state: StaminaState, sprinting: boolean, deltaSec: number): StaminaState {
  const delta = sprinting ? -state.drainPerSec * deltaSec : state.regenPerSec * deltaSec;
  const current = Math.max(0, Math.min(state.max, state.current + delta));
  return { ...state, current };
}

export function canSprint(state: StaminaState): boolean {
  return state.current > state.max * 0.05;
}

export function staminaRatio(state: StaminaState): number {
  if (state.max === 0) return 0;
  return state.current / state.max;
}
