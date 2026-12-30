import { MaterialType } from '../../lib/types';

/**
 * Maps abstract material types to Three.js PBR roughness and metalness values.
 */
export const MATERIAL_PRESETS: Record<
  MaterialType,
  { roughness: number; metalness: number }
> = {
  matte: { roughness: 0.85, metalness: 0.05 },
  glossy: { roughness: 0.15, metalness: 0.15 },
  metallic: { roughness: 0.25, metalness: 0.85 },
};

export function getPartMaterialProps(
  color: string,
  material: MaterialType,
  isSelected: boolean
) {
  const preset = MATERIAL_PRESETS[material] ?? MATERIAL_PRESETS.matte;
  return {
    color,
    roughness: preset.roughness,
    metalness: preset.metalness,
    emissive: isSelected ? color : '#000000',
    emissiveIntensity: isSelected ? 0.12 : 0,
  };
}
