import { PitchWidthPx, PitchHeightPx } from '../core/GameConfig';

export type Zone =
  | 'def-third'
  | 'mid-third'
  | 'att-third'
  | 'left'
  | 'center'
  | 'right'
  | 'penalty-area';

export function zoneFor(x: number, y: number): Zone[] {
  const zones: Zone[] = [];
  const xFrac = x / PitchWidthPx;
  const yFrac = y / PitchHeightPx;
  if (xFrac < 1 / 3) zones.push('def-third');
  else if (xFrac < 2 / 3) zones.push('mid-third');
  else zones.push('att-third');
  if (yFrac < 1 / 3) zones.push('left');
  else if (yFrac < 2 / 3) zones.push('center');
  else zones.push('right');
  if (
    (xFrac < 0.16 || xFrac > 0.84) &&
    yFrac > 0.24 &&
    yFrac < 0.76
  ) {
    zones.push('penalty-area');
  }
  return zones;
}

export function isInZone(x: number, y: number, zone: Zone): boolean {
  return zoneFor(x, y).includes(zone);
}
