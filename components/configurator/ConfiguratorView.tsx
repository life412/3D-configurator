'use client';

import dynamic from 'next/dynamic';
import ControlPanel from './ControlPanel';
import BottomToolbar from './BottomToolbar';
import ThemeToggle from '../ui/ThemeToggle';
import { useConfiguratorStore } from '../../hooks/useConfiguratorStore';
import { getProductById } from '../../lib/products';

const Canvas3D = dynamic(() => import('./Canvas3D'), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen w-full items-center justify-center text-sm font-medium text-slate-500">
      Loading 3D Studio...
    </div>
  ),
});

/**
 * Top-level client configurator layout combining the 3D canvas, control panel, and bottom toolbar.
 */
export default function ConfiguratorView() {
  const activeProductId = useConfiguratorStore((state) => state.activeProductId);
  const product = getProductById(activeProductId);

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      {/* Top-left studio header */}
      <header className="pointer-events-none fixed left-4 top-4 z-30 flex items-center gap-3">
        <div className="pointer-events-auto glass flex items-center gap-3 rounded-2xl px-4 py-2.5 shadow-lg">
          <div className="h-2.5 w-2.5 rounded-full bg-blue-600" />
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
              3D Studio · {product.name}
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Drag to orbit · Scroll to zoom · Click a part to select
            </p>
          </div>
        </div>
        <div className="pointer-events-auto">
          <ThemeToggle />
        </div>
      </header>

      {/* Fullscreen 3D Viewport */}
      <Canvas3D className="h-screen w-full" />

      {/* Floating Right Control Panel */}
      <ControlPanel />

      {/* Floating Bottom Action Dock */}
      <BottomToolbar />
    </main>
  );
}
