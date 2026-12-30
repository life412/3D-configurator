'use client';

import { ComponentType, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import type { WebGLRenderer } from 'three';
import SneakerModel from './SneakerModel';
import CapModel from './CapModel';
import {
  registerCanvasCapture,
  useConfiguratorStore,
} from '../../hooks/useConfiguratorStore';

export interface Canvas3DProps {
  className?: string;
  onCaptureReady?: (capture: () => string) => void;
}

const PRODUCT_MODELS: Record<string, ComponentType> = {
  sneaker: SneakerModel,
  cap: CapModel,
};

/**
 * React Three Fiber 3D viewport that dynamically renders the active product model and registers PNG capture.
 */
export default function Canvas3D({ className, onCaptureReady }: Canvas3DProps) {
  const glRef = useRef<WebGLRenderer | null>(null);
  const activeProductId = useConfiguratorStore((state) => state.activeProductId);
  const ActiveModel = PRODUCT_MODELS[activeProductId] ?? SneakerModel;

  useEffect(() => {
    return () => {
      registerCanvasCapture(null);
      glRef.current = null;
    };
  }, []);

  const handleCreated = ({ gl }: { gl: WebGLRenderer }) => {
    glRef.current = gl;
    const capture = () => gl.domElement.toDataURL('image/png');
    registerCanvasCapture(capture);
    onCaptureReady?.(capture);
  };

  return (
    <div
      className={`r3f-canvas relative h-[70vh] w-full ${className ?? ''}`}
      aria-label="3D Product Canvas"
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [3.2, 2.0, 3.6], fov: 42 }}
        gl={{ preserveDrawingBuffer: true, antialias: true }}
        onCreated={handleCreated}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 8, 5]} intensity={1.1} castShadow />
        <Center>
          <ActiveModel />
        </Center>
        <ContactShadows
          position={[0, -0.7, 0]}
          opacity={0.45}
          scale={8}
          blur={2.2}
          far={4}
        />
        <Environment preset="city" />
        <OrbitControls
          makeDefault
          enablePan={false}
          minDistance={2.2}
          maxDistance={7}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}
