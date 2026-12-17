import { useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageWindow, type ArchitecturalMaterialSet } from './stageAssets';

export interface StageRefProps {
  progressRef: RefObject<number>;
  materials: ArchitecturalMaterialSet;
}

const TREES: readonly { pos: [number, number, number]; scale: number }[] = [
  { pos: [-5.1, 0, 2.6], scale: 1.05 },
  { pos: [5.3, 0, -2.4], scale: 0.92 },
  { pos: [5.0, 0, 2.9], scale: 0.78 },
];

/**
 * Stage 07: Completed exterior terrace balustrade, timber entry, reflection basin, and trees.
 */
export function Stage07CompletedHouse({ progressRef, materials }: StageRefProps) {
  const rootRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const reveal = stageWindow(progressRef.current, 0.85, 0.98);
    if (!rootRef.current) return;

    rootRef.current.visible = reveal > 0.01;
    if (rootRef.current.visible) {
      rootRef.current.scale.set(1, reveal, 1);
    }
  });

  return (
    <group ref={rootRef} name="stage-07-completed-house" visible={false}>
      <mesh position={[1.85, 2.68, 2.42]} material={materials.glazing}>
        <boxGeometry args={[3.4, 0.68, 0.04]} />
      </mesh>
      <mesh position={[1.85, 3.02, 2.42]} material={materials.slateSteel}>
        <boxGeometry args={[3.42, 0.035, 0.06]} />
      </mesh>

      <mesh position={[-0.65, 1.08, 1.98]} castShadow material={materials.timber}>
        <boxGeometry args={[0.92, 1.5, 0.08]} />
      </mesh>
      <mesh position={[-0.65, 0.14, 2.65]} receiveShadow material={materials.stonePaver}>
        <boxGeometry args={[1.6, 0.14, 0.9]} />
      </mesh>
      <mesh position={[-0.65, 0.06, 3.55]} receiveShadow material={materials.stonePaver}>
        <boxGeometry args={[1.4, 0.08, 0.85]} />
      </mesh>
      <mesh position={[-0.65, 0.04, 4.5]} receiveShadow material={materials.stonePaver}>
        <boxGeometry args={[1.4, 0.06, 0.85]} />
      </mesh>

      <group position={[2.2, 0.02, 3.45]}>
        <mesh receiveShadow material={materials.concreteDark}>
          <boxGeometry args={[2.8, 0.08, 1.7]} />
        </mesh>
        <mesh position={[0, 0.045, 0]} material={materials.water}>
          <boxGeometry args={[2.56, 0.02, 1.46]} />
        </mesh>
      </group>

      {TREES.map((tree, idx) => (
        <group key={`tree-${idx}`} position={tree.pos} scale={tree.scale}>
          <mesh position={[0, 0.55, 0]} castShadow material={materials.timber}>
            <cylinderGeometry args={[0.07, 0.1, 1.1, 8]} />
          </mesh>
          <mesh position={[0, 1.45, 0]} castShadow receiveShadow material={materials.foliage}>
            <dodecahedronGeometry args={[0.72, 1]} />
          </mesh>
          <mesh position={[0.35, 1.18, 0.2]} castShadow material={materials.foliage}>
            <dodecahedronGeometry args={[0.45, 1]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
