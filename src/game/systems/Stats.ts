export type MatchStats = {
  shots: number;
  shotsOnTarget: number;
  passes: number;
  passesCompleted: number;
  tackles: number;
  tacklesWon: number;
  possessionMs: number;
};

export function emptyStats(): MatchStats {
  return {
    shots: 0,
    shotsOnTarget: 0,
    passes: 0,
    passesCompleted: 0,
    tackles: 0,
    tacklesWon: 0,
    possessionMs: 0,
  };
}

export function recordShot(stats: MatchStats, onTarget: boolean): MatchStats {
  return {
    ...stats,
    shots: stats.shots + 1,
    shotsOnTarget: stats.shotsOnTarget + (onTarget ? 1 : 0),
  };
}

export function recordPass(stats: MatchStats, completed: boolean): MatchStats {
  return {
    ...stats,
    passes: stats.passes + 1,
    passesCompleted: stats.passesCompleted + (completed ? 1 : 0),
  };
}

export function recordTackle(stats: MatchStats, won: boolean): MatchStats {
  return {
    ...stats,
    tackles: stats.tackles + 1,
    tacklesWon: stats.tacklesWon + (won ? 1 : 0),
  };
}

export function addPossession(stats: MatchStats, deltaMs: number): MatchStats {
  return { ...stats, possessionMs: stats.possessionMs + deltaMs };
}

export function possessionPercent(a: MatchStats, b: MatchStats): number {
  const total = a.possessionMs + b.possessionMs;
  if (total === 0) return 50;
  return Math.round((a.possessionMs / total) * 100);
}
