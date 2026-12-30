import { MATERIAL_TYPES } from '../constants';
import { ProductDefinition } from '../types';

export const capProduct: ProductDefinition = {
  id: 'cap',
  name: 'Cap',
  parts: [
    { id: 'crown', label: 'Crown' },
    { id: 'visor', label: 'Visor' },
    { id: 'button', label: 'Top Button' },
    { id: 'strap', label: 'Back Strap' },
    { id: 'logo', label: 'Front Logo' },
  ],
  availableMaterials: MATERIAL_TYPES,
  sizeOptions: ['S', 'M', 'L', 'XL'],
  defaultConfig: {
    colors: {
      crown: '#1f2937',
      visor: '#111827',
      button: '#3b82f6',
      strap: '#4b5563',
      logo: '#3b82f6',
    },
    materials: {
      crown: 'matte',
      visor: 'matte',
      button: 'glossy',
      strap: 'matte',
      logo: 'metallic',
    },
    size: 'M',
  },
};
