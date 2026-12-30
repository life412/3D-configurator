import { SavedDesign } from './types';
// Mock saved designs for the sneaker configurator

export const mockSavedDesigns: SavedDesign[] = [
  {
    id: '1',
    name: 'Midnight Blue',
    config: {
      colors: { sole: '#1e1e2f', body: '#2d2d4a', laces: '#ffffff', heelTab: '#4a4a6a', logo: '#fbbf24', stitching: '#94a3b8' },
      materials: { sole: 'matte', body: 'glossy', laces: 'matte', heelTab: 'metallic', logo: 'metallic', stitching: 'matte' },
      size: 9
    },
    thumbnail: '/thumbnails/midnight-blue.png'
  },
  {
    id: '2',
    name: 'Sunset Glow',
    config: {
      colors: { sole: '#f97316', body: '#fb923c', laces: '#fafafa', heelTab: '#f97316', logo: '#facc15', stitching: '#1e293b' },
      materials: { sole: 'glossy', body: 'glossy', laces: 'matte', heelTab: 'glossy', logo: 'metallic', stitching: 'matte' },
      size: 10
    },
    thumbnail: '/thumbnails/sunset-glow.png'
  }
];
