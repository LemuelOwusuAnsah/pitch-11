import {
  passAccuracyPercent,
  possessionPercent,
  shotAccuracyPercent,
  type MatchStats,
} from './Stats';

export type ScoreLine = {
  home: number;
  away: number;
  result: 'home-win' | 'away-win' | 'draw';
  label: string;
};

export type ResultSummary = {
  score: string;
  result: ScoreLine['result'];
  homePossession: number;
  awayPossession: number;
  homeShots: string;
  awayShots: string;
  homePasses: string;
  awayPasses: string;
};

export function scoreLine(home: number, away: number): ScoreLine {
  const result = home > away ? 'home-win' : away > home ? 'away-win' : 'draw';
  const label = result === 'home-win' ? 'Home win' : result === 'away-win' ? 'Away win' : 'Draw';
  return { home, away, result, label };
}

export function summarise(
  homeScore: number,
  awayScore: number,
  homeStats: MatchStats,
  awayStats: MatchStats
): ResultSummary {
  const line = scoreLine(homeScore, awayScore);
  return {
    score: `${line.home} \u2013 ${line.away}`,
    result: line.result,
    homePossession: possessionPercent(homeStats, awayStats),
    awayPossession: 100 - possessionPercent(homeStats, awayStats),
    homeShots: `${homeStats.shotsOnTarget}/${homeStats.shots} (${shotAccuracyPercent(homeStats)}%)`,
    awayShots: `${awayStats.shotsOnTarget}/${awayStats.shots} (${shotAccuracyPercent(awayStats)}%)`,
    homePasses: `${homeStats.passesCompleted}/${homeStats.passes} (${passAccuracyPercent(homeStats)}%)`,
    awayPasses: `${awayStats.passesCompleted}/${awayStats.passes} (${passAccuracyPercent(awayStats)}%)`,
  };
}
