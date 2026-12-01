/**
 * Arcade-fidelity palette approximating the Donkey Kong (Nintendo, 1981)
 * cabinet look: black backdrop, blue girders on 25m, red beams, yellow
 * ladders, and the classic skin/suit colors for Jumpman, DK, and Pauline.
 */
export const PALETTE = {
  black: '#000000', // design-token-exempt: canvas-art-palette
  girderRed: '#f80000', // design-token-exempt: canvas-art-palette
  girderPink: '#fc7460', // design-token-exempt: canvas-art-palette
  ladderYellow: '#fcc838', // design-token-exempt: canvas-art-palette
  bgBlue: '#0000a8', // design-token-exempt: canvas-art-palette
  bgLightBlue: '#3b3bff', // design-token-exempt: canvas-art-palette
  jumpmanRed: '#f83800', // design-token-exempt: canvas-art-palette
  jumpmanBlue: '#0058f8', // design-token-exempt: canvas-art-palette
  jumpmanSkin: '#fcc4a0', // design-token-exempt: canvas-art-palette
  dkBrown: '#c85a28', // design-token-exempt: canvas-art-palette
  dkLight: '#e8a058', // design-token-exempt: canvas-art-palette
  barrelOrange: '#e45c10', // design-token-exempt: canvas-art-palette
  barrelLight: '#fc9838', // design-token-exempt: canvas-art-palette
  paulinePink: '#f878b8', // design-token-exempt: canvas-art-palette
  paulineRed: '#f83800', // design-token-exempt: canvas-art-palette
  hammerWhite: '#fcfcfc', // design-token-exempt: canvas-art-palette
  fireBlue: '#3bfcfc', // design-token-exempt: canvas-art-palette
  fireWhite: '#fcfcfc', // design-token-exempt: canvas-art-palette
  oilGray: '#8c8c8c', // design-token-exempt: canvas-art-palette
  uiWhite: '#fcfcfc', // design-token-exempt: canvas-art-palette
  uiYellow: '#fcc838', // design-token-exempt: canvas-art-palette
} as const;

export type PaletteKey = keyof typeof PALETTE;
