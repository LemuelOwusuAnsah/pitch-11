export type PlayerRole =
  | 'gk'
  | 'defender'
  | 'midfielder'
  | 'forward';

export type RoleAttributes = {
  speed: number;
  shotPower: number;
  passAccuracy: number;
  tackleStrength: number;
};

export const RoleDefaults: Record<PlayerRole, RoleAttributes> = {
  gk: { speed: 6, shotPower: 6, passAccuracy: 0.6, tackleStrength: 0.4 },
  defender: { speed: 7.5, shotPower: 6, passAccuracy: 0.7, tackleStrength: 0.9 },
  midfielder: { speed: 8, shotPower: 8, passAccuracy: 0.9, tackleStrength: 0.6 },
  forward: { speed: 9, shotPower: 10, passAccuracy: 0.75, tackleStrength: 0.4 },
};

export function roleFromSlotIndex(slotIndex: number): PlayerRole {
  if (slotIndex === 0) return 'gk';
  if (slotIndex >= 1 && slotIndex <= 4) return 'defender';
  if (slotIndex >= 5 && slotIndex <= 8) return 'midfielder';
  return 'forward';
}
