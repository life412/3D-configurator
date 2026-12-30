'use client';

import Card from '../ui/Card';
import Button from '../ui/Button';
import { useConfiguratorStore } from '../../hooks/useConfiguratorStore';
import { PRODUCTS, getProductById } from '../../lib/products';

export interface ControlPanelProps {
  className?: string;
}

const COLOR_SWATCHES = [
  '#ffffff',
  '#f3f4f6',
  '#9ca3af',
  '#111827',
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
];

/**
 * Side panel for switching products and customizing parts, colors, materials, and sizes.
 */
export default function ControlPanel({ className = '' }: ControlPanelProps) {
  const {
    activeProductId,
    colors,
    materials,
    size,
    selectedPart,
    switchProduct,
    setSelectedPart,
    setColor,
    setMaterial,
    setSize,
  } = useConfiguratorStore();

  const product = getProductById(activeProductId);
  const activePart = selectedPart ?? product.parts[0]?.id ?? '';
  const activePartDef =
    product.parts.find((part) => part.id === activePart) ?? product.parts[0];
  const activeColor = colors[activePart] ?? '#ffffff';
  const activeMaterial = materials[activePart] ?? product.availableMaterials[0];

  return (
    <aside
      className={`fixed right-4 top-4 z-30 w-80 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl shadow-xl ${className}`}
      aria-label="Product Customization Controls"
    >
      <Card className="flex flex-col gap-5 text-slate-900 dark:text-slate-100">
        {/* Product Switcher */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            Product
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {PRODUCTS.map((item) => {
              const isCurrent = item.id === product.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchProduct(item.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    isCurrent
                      ? 'border-blue-500 bg-blue-600 text-white'
                      : 'border-neutral-200 bg-white/70 text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Part Selector */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            Part
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {product.parts.map((part) => {
              const isSelected = activePart === part.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPart(part.id)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-neutral-200 bg-white/70 text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full border border-neutral-300"
                    style={{ backgroundColor: colors[part.id] ?? '#ffffff' }}
                  />
                  <span>{part.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Color Picker */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
              Color
            </h2>
            <input
              type="color"
              aria-label={`Custom color for ${activePartDef?.label ?? activePart}`}
              value={activeColor}
              onChange={(e) => setColor(activePart, e.target.value)}
              className="h-7 w-9 cursor-pointer rounded border border-neutral-300 bg-transparent"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {COLOR_SWATCHES.map((swatch) => {
              const isActive = activeColor.toLowerCase() === swatch.toLowerCase();
              return (
                <button
                  key={swatch}
                  type="button"
                  aria-label={`Select color ${swatch}`}
                  onClick={() => setColor(activePart, swatch)}
                  className={`h-7 w-7 rounded-full border transition ${
                    isActive
                      ? 'scale-110 border-blue-600 ring-2 ring-blue-300'
                      : 'border-neutral-300 hover:scale-105'
                  }`}
                  style={{ backgroundColor: swatch }}
                />
              );
            })}
          </div>
        </div>

        {/* Material Selector */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            Material
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {product.availableMaterials.map((mat) => {
              const isActive = activeMaterial === mat;
              return (
                <Button
                  key={mat}
                  type="button"
                  onClick={() => setMaterial(activePart, mat)}
                  className={`!px-2 !py-1.5 text-xs capitalize !shadow-sm ${
                    isActive
                      ? '!bg-blue-600 !text-white'
                      : '!bg-neutral-100 !text-neutral-700 hover:!bg-neutral-200'
                  }`}
                >
                  {mat}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Size Selector */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            Size ({size})
          </h2>
          <div className="grid grid-cols-4 gap-1.5">
            {product.sizeOptions.map((s) => {
              const isActive = size === s;
              return (
                <button
                  key={String(s)}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`rounded-lg border py-1.5 text-xs font-medium transition ${
                    isActive
                      ? 'border-blue-500 bg-blue-600 text-white'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>
      </Card>
    </aside>
  );
}
