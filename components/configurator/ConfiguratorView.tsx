'use client';

import dynamic from 'next/dynamic';
import ControlPanel from './ControlPanel';
import BottomToolbar from './BottomToolbar';

const Canvas3D = dynamic(() => import('./Canvas3D'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[70vh] w-full items-center justify-center text-sm text-neutral-500">
      Loading 3D...
    </div>
  ),
});

/**
 * Top-level client configurator layout combining the 3D canvas, control panel, and bottom toolbar.
 */
export default function ConfiguratorView() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center">
      <Canvas3D />
      <ControlPanel />
      <BottomToolbar />
    </main>
  );
}
