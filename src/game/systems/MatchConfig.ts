export type Difficulty = 'casual' | 'standard' | 'hard';

export type MatchSettings = {
  realMinutes: number;
  gameMinutes: number;
  difficulty: Difficulty;
  startingPossession: 'home' | 'away';
};

export function defaultSettings(): MatchSettings {
  return {
    realMinutes: 5,
    gameMinutes: 90,
    difficulty: 'standard',
    startingPossession: 'home',
  };
}

export function realMsFromSettings(s: MatchSettings): number {
  return s.realMinutes * 60 * 1000;
}

export function halfRealMs(s: MatchSettings): number {
  return realMsFromSettings(s) / 2;
}

export function halfGameMinutes(s: MatchSettings): number {
  return s.gameMinutes / 2;
}

export function speedForDifficulty(d: Difficulty): number {
  switch (d) {
    case 'casual': return 0.85;
    case 'standard': return 1;
    case 'hard': return 1.2;
  }
}

export function validateSettings(s: MatchSettings): boolean {
  if (s.realMinutes <= 0 || s.realMinutes > 30) return false;
  if (s.gameMinutes <= 0 || s.gameMinutes > 180) return false;
  return true;
}

export function mergeSettings(base: MatchSettings, patch: Partial<MatchSettings>): MatchSettings {
  return { ...base, ...patch };
}
