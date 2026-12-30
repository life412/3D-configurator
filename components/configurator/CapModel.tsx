'use client';

import { ThreeEvent } from '@react-three/fiber';
import { useConfiguratorStore } from '../../hooks/useConfiguratorStore';
import { getPartMaterialProps } from './materialPresets';

const SIZE_SCALES: Record<string, number> = {
  S: 0.9,
  M: 1.0,
  L: 1.08,
  XL: 1.15,
};

/**
 * Procedural 3D cap mesh bound reactively to the active configurator store state.
 */
export default function CapModel() {
  const { colors, materials, size, selectedPart, setSelectedPart } =
    useConfiguratorStore();

  const handleSelect = (part: string) => (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    setSelectedPart(part);
  };

  const partProps = (part: string) =>
    getPartMaterialProps(
      colors[part] ?? '#1f2937',
      materials[part] ?? 'matte',
      selectedPart === part
    );

  const scale = SIZE_SCALES[String(size)] ?? 1.0;

  return (
    <group name="cap-root" scale={scale} position={[0, -0.1, 0]}>
      {/* Crown */}
      <mesh
        name="crown"
        castShadow
        receiveShadow
        position={[0, 0.2, 0]}
        onClick={handleSelect('crown')}
      >
        <sphereGeometry args={[0.95, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial {...partProps('crown')} />
      </mesh>

      {/* Visor / Brim */}
      <mesh
        name="visor"
        castShadow
        receiveShadow
        position={[0, 0.2, 0.85]}
        rotation={[0.08, 0, 0]}
        scale={[1, 0.08, 0.85]}
        onClick={handleSelect('visor')}
      >
        <cylinderGeometry args={[0.9, 0.92, 0.6, 32, 1, false, -Math.PI / 2, Math.PI]} />
        <meshStandardMaterial {...partProps('visor')} />
      </mesh>

      {/* Top Button */}
      <mesh
        name="button"
        castShadow
        position={[0, 1.16, 0]}
        onClick={handleSelect('button')}
      >
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial {...partProps('button')} />
      </mesh>

      {/* Back Strap */}
      <mesh
        name="strap"
        castShadow
        position={[0, 0.25, -0.92]}
        onClick={handleSelect('strap')}
      >
        <boxGeometry args={[0.55, 0.14, 0.1]} />
        <meshStandardMaterial {...partProps('strap')} />
      </mesh>

      {/* Front Logo */}
      <mesh
        name="logo"
        castShadow
        position={[0, 0.56, 0.88]}
        rotation={[-0.3, 0, 0]}
        onClick={handleSelect('logo')}
      >
        <boxGeometry args={[0.38, 0.22, 0.06]} />
        <meshStandardMaterial {...partProps('logo')} />
      </mesh>
    </group>
  );
}
