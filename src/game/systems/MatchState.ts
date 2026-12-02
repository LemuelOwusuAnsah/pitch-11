export type MatchPhase =
  | 'kickoff'
  | 'play'
  | 'goal'
  | 'halftime'
  | 'fulltime';

export type MatchScore = { home: number; away: number };

export type MatchData = {
  phase: MatchPhase;
  score: MatchScore;
  half: 1 | 2;
  homeSide: 'left' | 'right';
};

export function createMatch(): MatchData {
  return {
    phase: 'kickoff',
    score: { home: 0, away: 0 },
    half: 1,
    homeSide: 'left',
  };
}

export function recordGoal(
  match: MatchData,
  scorer: 'home' | 'away'
): MatchData {
  return {
    ...match,
    phase: 'goal',
    score: {
      home: match.score.home + (scorer === 'home' ? 1 : 0),
      away: match.score.away + (scorer === 'away' ? 1 : 0),
    },
  };
}

export function toKickoff(match: MatchData): MatchData {
  return { ...match, phase: 'kickoff' };
}

export function toPlay(match: MatchData): MatchData {
  return { ...match, phase: 'play' };
}

export function toHalftime(match: MatchData): MatchData {
  return {
    ...match,
    phase: 'halftime',
    half: match.half === 1 ? 2 : 1,
    homeSide: match.homeSide === 'left' ? 'right' : 'left',
  };
}

export function toFulltime(match: MatchData): MatchData {
  return { ...match, phase: 'fulltime' };
}
