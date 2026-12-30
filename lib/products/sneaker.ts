import { MATERIAL_TYPES, SIZES, SNEAKER_PARTS } from '../constants';
import { ProductDefinition } from '../types';

const SNEAKER_PART_LABELS: Record<(typeof SNEAKER_PARTS)[number], string> = {
  sole: 'Sole',
  body: 'Body',
  laces: 'Laces',
  heelTab: 'Heel Tab',
  logo: 'Logo',
  stitching: 'Stitching',
};

export const sneakerProduct: ProductDefinition = {
  id: 'sneaker',
  name: 'Sneaker',
  parts: SNEAKER_PARTS.map((id) => ({
    id,
    label: SNEAKER_PART_LABELS[id],
  })),
  availableMaterials: MATERIAL_TYPES,
  sizeOptions: SIZES,
  defaultConfig: {
    colors: {
      sole: '#e5e7eb',
      body: '#f3f4f6',
      laces: '#d1d5db',
      heelTab: '#9ca3af',
      logo: '#3b82f6',
      stitching: '#6b7280',
    },
    materials: {
      sole: 'matte',
      body: 'matte',
      laces: 'matte',
      heelTab: 'matte',
      logo: 'matte',
      stitching: 'matte',
    },
    size: 9,
  },
};
