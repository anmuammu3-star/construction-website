import { useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageWindow, type ArchitecturalMaterialSet } from './stageAssets';

export interface StageRefProps {
  progressRef: RefObject<number>;
  materials: ArchitecturalMaterialSet;
}

const COLUMN_FOOTINGS: readonly [number, number][] = [
  [-3.2, -2.0],
  [0, -2.0],
  [3.2, -2.0],
  [-3.2, 2.0],
  [0, 2.0],
  [3.2, 2.0],
];

/**
 * Stage 03: Reinforced concrete strip footings, steel rebar mat, starter dowels, and plinth slab.
 */
export function Stage03FoundationRebar({ progressRef, materials }: StageRefProps) {
  const rootRef = useRef<THREE.Group>(null);
  const rebarRef = useRef<THREE.Group>(null);
  const dowelsRef = useRef<THREE.Group>(null);
  const concreteRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const p = progressRef.current;
    const rebarReveal = stageWindow(p, 0.25, 0.36);
    const concreteReveal = stageWindow(p, 0.31, 0.43);

    if (!rootRef.current) return;
    rootRef.current.visible = rebarReveal > 0.01;
    if (!rootRef.current.visible) return;

    if (rebarRef.current) {
      rebarRef.current.visible = p < 0.48;
      rebarRef.current.scale.set(rebarReveal, 1, rebarReveal);
    }
    if (dowelsRef.current) {
      dowelsRef.current.visible = p < 0.5;
      dowelsRef.current.scale.set(1, rebarReveal, 1);
    }
    if (concreteRef.current) {
      concreteRef.current.visible = concreteReveal > 0.01;
      concreteRef.current.scale.set(1, concreteReveal, 1);
    }
  });

  return (
    <group ref={rootRef} name="stage-03-foundation-rebar" visible={false}>
      <group ref={rebarRef} position={[0, 0.12, 0]}>
        {[-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4].map((x) => (
          <mesh key={`rx-${x}`} position={[x, 0, 0]} material={materials.rebarSteel}>
            <boxGeometry args={[0.035, 0.035, 4.4]} />
          </mesh>
        ))}
        {[-1.8, -0.9, 0, 0.9, 1.8].map((z) => (
          <mesh key={`rz-${z}`} position={[0, 0.025, z]} material={materials.rebarSteel}>
            <boxGeometry args={[6.8, 0.035, 0.035]} />
          </mesh>
        ))}
      </group>

      <group ref={dowelsRef}>
        {COLUMN_FOOTINGS.map(([x, z], idx) => (
          <group key={`dowel-${idx}`} position={[x, 0.18, z]}>
            <mesh position={[-0.06, 0.22, -0.06]} material={materials.rebarSteel}>
              <boxGeometry args={[0.025, 0.55, 0.025]} />
            </mesh>
            <mesh position={[0.06, 0.22, 0.06]} material={materials.rebarSteel}>
              <boxGeometry args={[0.025, 0.55, 0.025]} />
            </mesh>
            <mesh position={[-0.06, 0.22, 0.06]} material={materials.rebarSteel}>
              <boxGeometry args={[0.025, 0.55, 0.025]} />
            </mesh>
            <mesh position={[0.06, 0.22, -0.06]} material={materials.rebarSteel}>
              <boxGeometry args={[0.025, 0.55, 0.025]} />
            </mesh>
          </group>
        ))}
      </group>

      <group ref={concreteRef}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow material={materials.concreteDark}>
          <boxGeometry args={[7.2, 0.22, 4.8]} />
        </mesh>
        <mesh position={[0, 0.3, 0]} castShadow receiveShadow material={materials.concrete}>
          <boxGeometry args={[6.8, 0.12, 4.4]} />
        </mesh>
      </group>
    </group>
  );
}
