import { useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageWindow, type ArchitecturalMaterialSet } from './stageAssets';

export interface StageRefProps {
  progressRef: RefObject<number>;
  materials: ArchitecturalMaterialSet;
}

const COLUMN_GRID: readonly [number, number][] = [
  [-3.2, -2.0],
  [0, -2.0],
  [3.2, -2.0],
  [-3.2, 2.0],
  [0, 2.0],
  [3.2, 2.0],
];

/**
 * Stage 04: Ground structural columns, ring beams, shear core, cantilevered slab, and upper columns.
 */
export function Stage04ColumnsBeamsSlabs({ progressRef, materials }: StageRefProps) {
  const rootRef = useRef<THREE.Group>(null);
  const groundColsRef = useRef<THREE.Group>(null);
  const beamsRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const midSlabRef = useRef<THREE.Mesh>(null);
  const upperColsRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const p = progressRef.current;
    const groundFrame = stageWindow(p, 0.4, 0.49);
    const midSlab = stageWindow(p, 0.46, 0.54);
    const upperFrame = stageWindow(p, 0.51, 0.59);

    if (!rootRef.current) return;
    rootRef.current.visible = groundFrame > 0.01;
    if (!rootRef.current.visible) return;

    if (groundColsRef.current) {
      groundColsRef.current.scale.set(1, groundFrame, 1);
    }
    if (beamsRef.current) {
      beamsRef.current.visible = groundFrame > 0.7;
    }
    if (coreRef.current) {
      coreRef.current.visible = midSlab > 0.01;
      coreRef.current.scale.set(1, Math.max(0.01, midSlab), 1);
    }
    if (midSlabRef.current) {
      midSlabRef.current.visible = midSlab > 0.01;
      midSlabRef.current.scale.set(midSlab, 1, midSlab);
    }
    if (upperColsRef.current) {
      upperColsRef.current.visible = upperFrame > 0.01;
      upperColsRef.current.scale.set(1, Math.max(0.01, upperFrame), 1);
    }
  });

  return (
    <group ref={rootRef} name="stage-04-structure-frame" visible={false}>
      <group ref={groundColsRef} position={[0, 0.36, 0]}>
        {COLUMN_GRID.map(([x, z], idx) => (
          <mesh
            key={`gf-col-${idx}`}
            position={[x, 0.84, z]}
            castShadow
            receiveShadow
            material={materials.slateSteel}
          >
            <boxGeometry args={[0.2, 1.68, 0.2]} />
          </mesh>
        ))}
      </group>

      <group ref={beamsRef}>
        <mesh position={[0, 2.06, -2.0]} castShadow material={materials.slateSteel}>
          <boxGeometry args={[6.6, 0.16, 0.18]} />
        </mesh>
        <mesh position={[0, 2.06, 2.0]} castShadow material={materials.slateSteel}>
          <boxGeometry args={[6.6, 0.16, 0.18]} />
        </mesh>
        <mesh position={[-3.2, 2.06, 0]} castShadow material={materials.slateSteel}>
          <boxGeometry args={[0.18, 0.16, 4.18]} />
        </mesh>
        <mesh position={[3.2, 2.06, 0]} castShadow material={materials.slateSteel}>
          <boxGeometry args={[0.18, 0.16, 4.18]} />
        </mesh>
      </group>

      <group ref={coreRef} position={[-1.4, 0.36, -0.5]}>
        <mesh position={[0, 1.6, 0]} castShadow receiveShadow material={materials.concreteDark}>
          <boxGeometry args={[1.5, 3.2, 1.7]} />
        </mesh>
      </group>

      <mesh
        ref={midSlabRef}
        position={[0.3, 2.22, 0.1]}
        castShadow
        receiveShadow
        material={materials.concrete}
      >
        <boxGeometry args={[7.4, 0.2, 4.8]} />
      </mesh>

      <group ref={upperColsRef} position={[0, 2.32, 0]}>
        {COLUMN_GRID.map(([x, z], idx) => (
          <mesh
            key={`uf-col-${idx}`}
            position={[x, 0.79, z]}
            castShadow
            material={materials.slateSteel}
          >
            <boxGeometry args={[0.16, 1.58, 0.16]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
