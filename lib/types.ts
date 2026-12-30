// TypeScript interfaces for multi-product 3D configurator

export type MaterialType = 'matte' | 'glossy' | 'metallic';

export interface ProductPartDefinition {
  id: string;
  label: string;
}

export interface ProductConfig {
  colors: Record<string, string>;
  materials: Record<string, MaterialType>;
  size: string | number;
}

export interface ProductDefinition {
  id: string;
  name: string;
  parts: readonly ProductPartDefinition[];
  availableMaterials: readonly MaterialType[];
  sizeOptions: readonly (string | number)[];
  defaultConfig: ProductConfig;
}

export interface SneakerColors {
  sole: string;
  body: string;
  laces: string;
  heelTab: string;
  logo: string;
  stitching: string;
}

export interface SneakerMaterials {
  sole: MaterialType;
  body: MaterialType;
  laces: MaterialType;
  heelTab: MaterialType;
  logo: MaterialType;
  stitching: MaterialType;
}

export interface SneakerConfig {
  colors: SneakerColors;
  materials: SneakerMaterials;
  size: number;
}

export interface SavedDesign {
  id: string;
  name: string;
  productId?: string;
  config: ProductConfig | SneakerConfig;
  thumbnail: string;
}

export interface ConfiguratorState {
  activeProductId: string;
  productConfigs: Record<string, ProductConfig>;
  colors: Record<string, string>;
  materials: Record<string, MaterialType>;
  size: string | number;
  selectedPart: string | null;
  achievements: string[];
  savedDesigns: SavedDesign[];
  switchProduct: (productId: string) => void;
  setColor: (part: string, color: string) => void;
  setMaterial: (part: string, material: MaterialType) => void;
  setSize: (size: string | number) => void;
  setSelectedPart: (part: string | null) => void;
  resetToDefaults: () => void;
  randomizeDesign: () => void;
  saveDesign: (name: string) => void;
  loadDesign: (id: string) => void;
  deleteDesign: (id: string) => void;
  unlockAchievement: (id: string) => void;
  takeScreenshot: () => Promise<string>;
}
