export type Difficulty = 'casual' | 'standard' | 'hard';

export type MatchLength = 5 | 10 | 15;

export type PreMatchConfig = {
  difficulty: Difficulty;
  matchLengthMin: MatchLength;
  homeTeamId: string;
  awayTeamId: string;
};

export const DEFAULT_PREMATCH: PreMatchConfig = {
  difficulty: 'standard',
  matchLengthMin: 5,
  homeTeamId: 'home',
  awayTeamId: 'away',
};

export function difficultySpeedMultiplier(d: Difficulty): number {
  switch (d) {
    case 'casual': return 0.8;
    case 'standard': return 1;
    case 'hard': return 1.2;
  }
}

export function difficultyReactionMs(d: Difficulty): number {
  switch (d) {
    case 'casual': return 400;
    case 'standard': return 220;
    case 'hard': return 120;
  }
}

export function realMsFromLength(min: MatchLength): number {
  return min * 60 * 1000;
}
