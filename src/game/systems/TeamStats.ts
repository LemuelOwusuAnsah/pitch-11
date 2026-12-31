import type { MatchStats } from './Stats';

export type TeamStatsSummary = {
  side: 'home' | 'away';
  goals: number;
  shots: number;
  shotsOnTarget: number;
  passes: number;
  passesCompleted: number;
  tackles: number;
  tacklesWon: number;
  possessionMs: number;
  passAccuracy: number;
  shotAccuracy: number;
  tackleWinRate: number;
};

function safePercent(num: number, den: number): number {
  if (den === 0) return 0;
  return Math.round((num / den) * 100);
}

export function summariseTeam(
  side: 'home' | 'away',
  goals: number,
  stats: MatchStats
): TeamStatsSummary {
  return {
    side,
    goals,
    shots: stats.shots,
    shotsOnTarget: stats.shotsOnTarget,
    passes: stats.passes,
    passesCompleted: stats.passesCompleted,
    tackles: stats.tackles,
    tacklesWon: stats.tacklesWon,
    possessionMs: stats.possessionMs,
    passAccuracy: safePercent(stats.passesCompleted, stats.passes),
    shotAccuracy: safePercent(stats.shotsOnTarget, stats.shots),
    tackleWinRate: safePercent(stats.tacklesWon, stats.tackles),
  };
}

export function emptyTeamSummary(side: 'home' | 'away'): TeamStatsSummary {
  return summariseTeam(side, 0, {
    shots: 0,
    shotsOnTarget: 0,
    passes: 0,
    passesCompleted: 0,
    tackles: 0,
    tacklesWon: 0,
    possessionMs: 0,
  });
}
