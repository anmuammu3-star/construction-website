import { useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageWindow, type ArchitecturalMaterialSet } from './stageAssets';

export interface StageRefProps {
  progressRef: RefObject<number>;
  materials: ArchitecturalMaterialSet;
}

const BATTER_BOARDS: readonly [number, number, number][] = [
  [-4.2, 0.3, -3.1],
  [4.2, 0.3, -3.1],
  [-4.2, 0.3, 3.1],
  [4.2, 0.3, 3.1],
];

/**
 * Stage 02: Stripped building footprint, gravel blinding pad, soil berms, and batter boards.
 */
export function Stage02SiteExcavation({ progressRef, materials }: StageRefProps) {
  const rootRef = useRef<THREE.Group>(null);
  const footprintRef = useRef<THREE.Mesh>(null);
  const gravelRef = useRef<THREE.Mesh>(null);
  const bermsRef = useRef<THREE.Group>(null);
  const battersRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const p = progressRef.current;
    const reveal = stageWindow(p, 0.12, 0.26);
    if (!rootRef.current) return;

    rootRef.current.visible = reveal > 0.01;
    if (!rootRef.current.visible) return;

    if (footprintRef.current) {
      footprintRef.current.position.y = 0.015 * reveal;
      footprintRef.current.scale.set(reveal, 1, reveal);
    }
    if (gravelRef.current) {
      gravelRef.current.position.y = 0.04 * reveal;
      gravelRef.current.scale.set(reveal, 1, reveal);
    }
    if (bermsRef.current) {
      bermsRef.current.visible = p < 0.72;
      bermsRef.current.scale.set(1, reveal, 1);
    }
    if (battersRef.current) {
      battersRef.current.visible = p < 0.48;
      battersRef.current.scale.set(1, reveal, 1);
    }
  });

  return (
    <group ref={rootRef} name="stage-02-excavation" visible={false}>
      <mesh ref={footprintRef} position={[0, 0.015, 0]} receiveShadow material={materials.soil}>
        <boxGeometry args={[8.4, 0.03, 6.2]} />
      </mesh>
      <mesh ref={gravelRef} position={[0, 0.04, 0]} receiveShadow material={materials.gravel}>
        <boxGeometry args={[7.4, 0.05, 5.2]} />
      </mesh>

      <group ref={bermsRef}>
        <mesh position={[-4.6, 0.08, 0]} castShadow receiveShadow material={materials.soil}>
          <boxGeometry args={[0.55, 0.16, 6.4]} />
        </mesh>
        <mesh position={[4.6, 0.08, 0]} castShadow receiveShadow material={materials.soil}>
          <boxGeometry args={[0.55, 0.16, 6.4]} />
        </mesh>
      </group>

      <group ref={battersRef}>
        {BATTER_BOARDS.map((pos, index) => (
          <group key={`batter-${index}`} position={pos}>
            <mesh position={[-0.3, 0, 0]} material={materials.timber}>
              <boxGeometry args={[0.06, 0.55, 0.06]} />
            </mesh>
            <mesh position={[0.3, 0, 0]} material={materials.timber}>
              <boxGeometry args={[0.06, 0.55, 0.06]} />
            </mesh>
            <mesh position={[0, 0.18, 0]} material={materials.slateSteel}>
              <boxGeometry args={[0.75, 0.08, 0.04]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
