export type SetPieceKind = 'kickoff' | 'throwin' | 'corner' | 'goalkick' | 'freekick' | 'penalty';

export type SetPiece = {
  kind: SetPieceKind;
  x: number;
  y: number;
  takenBy: 'home' | 'away';
};

export function isSetPiece(kind: SetPieceKind): boolean {
  return kind !== 'kickoff';
}

export function requiresWall(kind: SetPieceKind): boolean {
  return kind === 'freekick' || kind === 'penalty';
}

export function requiresKeeper(kind: SetPieceKind): boolean {
  return kind === 'penalty';
}
