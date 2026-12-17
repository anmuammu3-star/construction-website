import { useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ArchitecturalMaterialSet } from './stageAssets';

export interface StageRefProps {
  progressRef: RefObject<number>;
  materials: ArchitecturalMaterialSet;
}

const SURVEY_PEGS: readonly [number, number][] = [
  [-5.2, -4.0],
  [5.2, -4.0],
  [5.2, 4.0],
  [-5.2, 4.0],
];

/**
 * Stage 01: Undisturbed residential plot, survey pegs, and datum reference grid.
 */
export function Stage01EmptyLand({ progressRef, materials }: StageRefProps) {
  const pegsRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (pegsRef.current) {
      pegsRef.current.visible = progressRef.current < 0.88;
    }
  });

  return (
    <group name="stage-01-empty-land">
      <mesh position={[0, -0.18, 0]} receiveShadow material={materials.grass}>
        <boxGeometry args={[14, 0.36, 12]} />
      </mesh>
      <mesh position={[0, -0.37, 0]} receiveShadow material={materials.soil}>
        <boxGeometry args={[14.3, 0.08, 12.3]} />
      </mesh>
      <gridHelper args={[14, 28, '#B8D3E8', '#DCEAF4']} position={[0, 0.005, 0]} />

      <group ref={pegsRef}>
        {SURVEY_PEGS.map(([x, z], idx) => (
          <group key={`peg-${idx}`} position={[x, 0, z]}>
            <mesh position={[0, 0.25, 0]} castShadow material={materials.timber}>
              <boxGeometry args={[0.07, 0.5, 0.07]} />
            </mesh>
            <mesh position={[0, 0.52, 0]} material={materials.slateSteel}>
              <boxGeometry args={[0.1, 0.08, 0.1]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
