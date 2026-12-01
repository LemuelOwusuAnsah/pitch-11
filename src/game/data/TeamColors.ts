export type TeamPalette = {
  primary: number;
  secondary: number;
  goalkeeper: number;
  numberColor: string;
};

export const HomePalette: TeamPalette = {
  primary: 0x1e88e5,
  secondary: 0xffffff,
  goalkeeper: 0xfacc15,
  numberColor: '#ffffff',
};

export const AwayPalette: TeamPalette = {
  primary: 0xe53935,
  secondary: 0x111111,
  goalkeeper: 0x8b5cf6,
  numberColor: '#ffffff',
};

export function paletteFor(side: 'home' | 'away'): TeamPalette {
  return side === 'home' ? HomePalette : AwayPalette;
}
