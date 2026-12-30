'use client';

import { ThreeEvent } from '@react-three/fiber';
import { useConfiguratorStore } from '../../hooks/useConfiguratorStore';
import { getPartMaterialProps } from './materialPresets';

/**
 * Procedural 3D sneaker mesh bound reactively to the active configurator store state.
 */
export default function SneakerModel() {
  const { colors, materials, size, selectedPart, setSelectedPart } =
    useConfiguratorStore();

  const handleSelect = (part: string) => (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    setSelectedPart(part);
  };

  const partMaterial = (part: string) =>
    getPartMaterialProps(
      colors[part] ?? '#e5e7eb',
      materials[part] ?? 'matte',
      selectedPart === part
    );

  // Scale subtly with shoe size (US 6-13)
  const numericSize = typeof size === 'number' ? size : 9;
  const scale = 0.9 + (numericSize - 6) * 0.025;

  return (
    <group name="sneaker-root" scale={scale} position={[0, -0.25, 0]}>
      {/* Sole: midsole + outsole */}
      <group name="sole" onClick={handleSelect('sole')}>
        <mesh name="sole" castShadow receiveShadow position={[0, 0.14, 0]}>
          <boxGeometry args={[2.5, 0.28, 1.02]} />
          <meshStandardMaterial {...partMaterial('sole')} />
        </mesh>
        <mesh castShadow receiveShadow position={[1.15, 0.16, 0]}>
          <cylinderGeometry args={[0.51, 0.51, 0.26, 24]} />
          <meshStandardMaterial {...partMaterial('sole')} />
        </mesh>
        <mesh castShadow receiveShadow position={[-1.12, 0.14, 0]}>
          <cylinderGeometry args={[0.49, 0.49, 0.28, 24]} />
          <meshStandardMaterial {...partMaterial('sole')} />
        </mesh>
      </group>

      {/* Body: main upper, toe box, and ankle collar */}
      <group name="body" onClick={handleSelect('body')}>
        <mesh name="body" castShadow receiveShadow position={[-0.15, 0.55, 0]}>
          <boxGeometry args={[2.0, 0.58, 0.92]} />
          <meshStandardMaterial {...partMaterial('body')} />
        </mesh>
        <mesh castShadow receiveShadow position={[0.98, 0.42, 0]}>
          <sphereGeometry args={[0.46, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial {...partMaterial('body')} />
        </mesh>
        <mesh castShadow receiveShadow position={[-0.75, 0.88, 0]}>
          <cylinderGeometry args={[0.44, 0.46, 0.36, 24]} />
          <meshStandardMaterial {...partMaterial('body')} />
        </mesh>
      </group>

      {/* Laces: 4 lace bars across the vamp */}
      <group name="laces" onClick={handleSelect('laces')}>
        {[0.12, 0.36, 0.6, 0.84].map((xOffset, idx) => (
          <mesh
            key={xOffset}
            name={idx === 0 ? 'laces' : undefined}
            castShadow
            position={[xOffset - 0.1, 0.87 - idx * 0.06, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.03, 0.03, 0.62, 12]} />
            <meshStandardMaterial {...partMaterial('laces')} />
          </mesh>
        ))}
      </group>

      {/* Heel Tab */}
      <mesh
        name="heelTab"
        castShadow
        receiveShadow
        position={[-1.18, 0.95, 0]}
        rotation={[0, 0, 0.15]}
        onClick={handleSelect('heelTab')}
      >
        <boxGeometry args={[0.16, 0.42, 0.46]} />
        <meshStandardMaterial {...partMaterial('heelTab')} />
      </mesh>

      {/* Logo: side emblem on both sides */}
      <group name="logo" onClick={handleSelect('logo')}>
        {[0.47, -0.47].map((zPos, idx) => (
          <mesh
            key={zPos}
            name={idx === 0 ? 'logo' : undefined}
            castShadow
            position={[0.05, 0.54, zPos]}
            rotation={[0, 0, -0.22]}
          >
            <boxGeometry args={[0.85, 0.14, 0.04]} />
            <meshStandardMaterial {...partMaterial('logo')} />
          </mesh>
        ))}
      </group>

      {/* Stitching: decorative trim along midsole/upper seam */}
      <group name="stitching" onClick={handleSelect('stitching')}>
        {[0.47, -0.47].map((zPos, idx) => (
          <mesh
            key={zPos}
            name={idx === 0 ? 'stitching' : undefined}
            position={[0, 0.3, zPos]}
          >
            <boxGeometry args={[2.25, 0.03, 0.03]} />
            <meshStandardMaterial {...partMaterial('stitching')} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
