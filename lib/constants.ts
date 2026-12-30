// Color, material, and size constants for the sneaker configurator

export const SNEAKER_PARTS = ['sole', 'body', 'laces', 'heelTab', 'logo', 'stitching'] as const;

export const MATERIAL_TYPES = ['matte', 'glossy', 'metallic'] as const;

export const SIZES = [6,7,8,9,10,11,12,13];

export const COLOR_PALETTE = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  accent: '#ec4899',
  backgroundLight: '#ffffff',
  backgroundDark: '#0a0a0a',
  glassDark: 'rgba(255,255,255,0.1)',
  glassLight: 'rgba(0,0,0,0.05)'
};
