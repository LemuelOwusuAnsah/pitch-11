import type { Vec2 } from '../core/Math';
import type { Formation, TeamSide } from '../data/Team';

export type PitchRect = { widthPx: number; heightPx: number };

export type FormationPlacement = {
  slotIndex: number;
  pos: Vec2;
};

export function placeFormation(
  formation: Formation,
  side: TeamSide,
  pitch: PitchRect,
  marginPx: number
): FormationPlacement[] {
  const usableW = pitch.widthPx - marginPx * 2;
  const usableH = pitch.heightPx - marginPx * 2;

  return formation.slots.map((slot, i) => {
    const normalizedX = side === 'home' ? slot.x : 1 - slot.x;
    return {
      slotIndex: i,
      pos: {
        x: marginPx + normalizedX * usableW,
        y: marginPx + slot.y * usableH,
      },
    };
  });
}

export function centroid(placements: ReadonlyArray<FormationPlacement>): Vec2 {
  if (placements.length === 0) return { x: 0, y: 0 };
  let sx = 0;
  let sy = 0;
  for (const p of placements) {
    sx += p.pos.x;
    sy += p.pos.y;
  }
  return { x: sx / placements.length, y: sy / placements.length };
}

export function boundsOf(placements: ReadonlyArray<FormationPlacement>): {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
} {
  if (placements.length === 0) {
    return { minX: 0, maxX: 0, minY: 0, maxY: 0 };
  }
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of placements) {
    if (p.pos.x < minX) minX = p.pos.x;
    if (p.pos.x > maxX) maxX = p.pos.x;
    if (p.pos.y < minY) minY = p.pos.y;
    if (p.pos.y > maxY) maxY = p.pos.y;
  }
  return { minX, maxX, minY, maxY };
}
