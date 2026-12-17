import type { Toast } from './Toast';

export type GameEventKind =
  | 'goal'
  | 'corner'
  | 'throwin'
  | 'offside'
  | 'foul'
  | 'halftime'
  | 'fulltime'
  | 'kickoff';

export function announce(toast: Toast, kind: GameEventKind, side?: 'home' | 'away'): void {
  const label = labelFor(kind, side);
  const color = kind === 'goal' ? '#facc15' : kind === 'fulltime' ? '#ef4444' : '#ffffff';
  toast.show({ text: label, color, durationMs: kind === 'goal' ? 1800 : 1200 });
}

function labelFor(kind: GameEventKind, side?: 'home' | 'away'): string {
  switch (kind) {
    case 'goal':
      return 'GOAL! ' + (side === 'home' ? 'Home' : side === 'away' ? 'Away' : '');
    case 'corner':
      return 'CORNER';
    case 'throwin':
      return 'THROW-IN';
    case 'offside':
      return 'OFFSIDE';
    case 'foul':
      return 'FOUL';
    case 'halftime':
      return 'HALF-TIME';
    case 'fulltime':
      return 'FULL-TIME';
    case 'kickoff':
      return 'KICK-OFF';
  }
}
