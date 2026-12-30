import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ConfiguratorState,
  MaterialType,
  ProductConfig,
  SavedDesign,
} from '../lib/types';
import { DEFAULT_PRODUCT_ID, PRODUCTS, getProductById } from '../lib/products';
import { mockSavedDesigns } from '../lib/mockSavedDesigns';

const RANDOM_SWATCHES = [
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#06b6d4',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#111827',
  '#f3f4f6',
  '#e5e7eb',
  '#6b7280',
];

let canvasCaptureFn: (() => string) | null = null;

/**
 * Registers a callback that returns a PNG data URL from the active WebGL canvas.
 */
export function registerCanvasCapture(fn: (() => string) | null): void {
  canvasCaptureFn = fn;
}

function triggerPngDownload(dataUrl: string): void {
  if (typeof document === 'undefined' || !dataUrl) return;
  const link = document.createElement('a');
  link.download = `my-3d-design-${Date.now()}.png`;
  link.href = dataUrl;
  link.click();
}

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function cloneConfig(config: ProductConfig): ProductConfig {
  return {
    colors: { ...config.colors },
    materials: { ...config.materials },
    size: config.size,
  };
}

function buildInitialConfigs(): Record<string, ProductConfig> {
  const configs: Record<string, ProductConfig> = {};
  for (const product of PRODUCTS) {
    configs[product.id] = cloneConfig(product.defaultConfig);
  }
  return configs;
}

const initialConfigs = buildInitialConfigs();
const initialProduct = getProductById(DEFAULT_PRODUCT_ID);

/**
 * Zustand store managing multi-product 3D configurations, saved designs, achievements, and screenshots.
 */
export const useConfiguratorStore = create<ConfiguratorState>()(
  persist(
    (set, get) => ({
      activeProductId: DEFAULT_PRODUCT_ID,
      productConfigs: initialConfigs,
      colors: { ...initialProduct.defaultConfig.colors },
      materials: { ...initialProduct.defaultConfig.materials },
      size: initialProduct.defaultConfig.size,
      selectedPart: initialProduct.parts[0]?.id ?? null,
      achievements: [],
      savedDesigns: mockSavedDesigns,

      switchProduct: (productId: string) => {
        const product = getProductById(productId);
        const existing = get().productConfigs[product.id];
        const nextConfig = existing
          ? cloneConfig(existing)
          : cloneConfig(product.defaultConfig);

        set((state) => ({
          activeProductId: product.id,
          productConfigs: {
            ...state.productConfigs,
            [product.id]: nextConfig,
          },
          colors: nextConfig.colors,
          materials: nextConfig.materials,
          size: nextConfig.size,
          selectedPart: product.parts[0]?.id ?? null,
        }));
      },

      setColor: (part: string, color: string) =>
        set((state) => {
          const colors = { ...state.colors, [part]: color };
          const current = state.productConfigs[state.activeProductId];
          return {
            colors,
            productConfigs: {
              ...state.productConfigs,
              [state.activeProductId]: {
                ...current,
                colors,
                materials: state.materials,
                size: state.size,
              },
            },
          };
        }),

      setMaterial: (part: string, material: MaterialType) =>
        set((state) => {
          const materials = { ...state.materials, [part]: material };
          const current = state.productConfigs[state.activeProductId];
          return {
            materials,
            productConfigs: {
              ...state.productConfigs,
              [state.activeProductId]: {
                ...current,
                colors: state.colors,
                materials,
                size: state.size,
              },
            },
          };
        }),

      setSize: (size: string | number) =>
        set((state) => {
          const current = state.productConfigs[state.activeProductId];
          return {
            size,
            productConfigs: {
              ...state.productConfigs,
              [state.activeProductId]: {
                ...current,
                colors: state.colors,
                materials: state.materials,
                size,
              },
            },
          };
        }),

      setSelectedPart: (part: string | null) =>
        set(() => ({ selectedPart: part })),

      resetToDefaults: () =>
        set((state) => {
          const product = getProductById(state.activeProductId);
          const fresh = cloneConfig(product.defaultConfig);
          return {
            colors: fresh.colors,
            materials: fresh.materials,
            size: fresh.size,
            selectedPart: product.parts[0]?.id ?? null,
            productConfigs: {
              ...state.productConfigs,
              [product.id]: fresh,
            },
          };
        }),

      randomizeDesign: () =>
        set((state) => {
          const product = getProductById(state.activeProductId);
          const colors = { ...state.colors };
          const materials = { ...state.materials };
          for (const part of product.parts) {
            colors[part.id] = pickRandom(RANDOM_SWATCHES);
            materials[part.id] = pickRandom(product.availableMaterials);
          }
          return {
            colors,
            materials,
            productConfigs: {
              ...state.productConfigs,
              [product.id]: {
                colors,
                materials,
                size: state.size,
              },
            },
          };
        }),

      saveDesign: (name: string) => {
        const id = Date.now().toString();
        const { activeProductId, colors, materials, size } = get();
        const config: ProductConfig = {
          colors: { ...colors },
          materials: { ...materials },
          size,
        };
        const thumbnail = canvasCaptureFn ? canvasCaptureFn() : '';
        set((state) => ({
          savedDesigns: [
            ...state.savedDesigns,
            { id, name, productId: activeProductId, config, thumbnail },
          ],
        }));
      },

      loadDesign: (id: string) => {
        const design = get().savedDesigns.find((d: SavedDesign) => d.id === id);
        if (!design) return;
        const targetProductId = design.productId ?? DEFAULT_PRODUCT_ID;
        const product = getProductById(targetProductId);
        const loadedConfig: ProductConfig = {
          colors: { ...design.config.colors },
          materials: { ...design.config.materials },
          size: design.config.size,
        };
        set((state) => ({
          activeProductId: product.id,
          colors: loadedConfig.colors,
          materials: loadedConfig.materials,
          size: loadedConfig.size,
          selectedPart: product.parts[0]?.id ?? null,
          productConfigs: {
            ...state.productConfigs,
            [product.id]: loadedConfig,
          },
        }));
      },

      deleteDesign: (id: string) =>
        set((state) => ({
          savedDesigns: state.savedDesigns.filter((d: SavedDesign) => d.id !== id),
        })),

      unlockAchievement: (id: string) =>
        set((state) => ({
          achievements: state.achievements.includes(id)
            ? state.achievements
            : [...state.achievements, id],
        })),

      takeScreenshot: async (): Promise<string> => {
        let dataUrl = canvasCaptureFn ? canvasCaptureFn() : '';
        if (!dataUrl && typeof document !== 'undefined') {
          const canvas = document.querySelector(
            '.r3f-canvas canvas'
          ) as HTMLCanvasElement | null;
          if (canvas) {
            dataUrl = canvas.toDataURL('image/png');
          }
        }
        if (dataUrl) {
          triggerPngDownload(dataUrl);
          get().unlockAchievement('screenshot-pro');
        }
        return dataUrl;
      },
    }),
    { name: 'sneaker-configurator-store' }
  )
);
