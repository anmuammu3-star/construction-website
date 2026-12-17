import { useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageWindow, type ArchitecturalMaterialSet } from './stageAssets';

export interface StageRefProps {
  progressRef: RefObject<number>;
  materials: ArchitecturalMaterialSet;
}

/**
 * Stage 06: MEP electrical conduits, plumbing manifolds, timber soffits, and interior stone flooring.
 */
export function Stage06MepFlooringFinishing({ progressRef, materials }: StageRefProps) {
  const rootRef = useRef<THREE.Group>(null);
  const servicesRef = useRef<THREE.Group>(null);
  const finishRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const p = progressRef.current;
    const mep = stageWindow(p, 0.71, 0.8);
    const finish = stageWindow(p, 0.76, 0.87);

    if (!rootRef.current) return;
    rootRef.current.visible = mep > 0.01;
    if (!rootRef.current.visible) return;

    if (servicesRef.current) {
      servicesRef.current.visible = p < 0.9;
      servicesRef.current.scale.set(1, mep, 1);
    }
    if (finishRef.current) {
      finishRef.current.visible = finish > 0.01;
      finishRef.current.scale.set(finish, 1, finish);
    }
  });

  return (
    <group ref={rootRef} name="stage-06-mep-finishing" visible={false}>
      <group ref={servicesRef}>
        <mesh position={[-2.2, 1.18, 1.82]} material={materials.conduitBlue}>
          <boxGeometry args={[0.06, 1.5, 0.06]} />
        </mesh>
        <mesh position={[-0.9, 1.92, 1.82]} material={materials.conduitBlue}>
          <boxGeometry args={[2.6, 0.06, 0.06]} />
        </mesh>
        <mesh position={[-2.0, 1.15, -1.65]} material={materials.copperPipe}>
          <cylinderGeometry args={[0.035, 0.035, 1.55, 10]} />
        </mesh>
        <mesh position={[-1.84, 1.15, -1.65]} material={materials.copperPipe}>
          <cylinderGeometry args={[0.03, 0.03, 1.55, 10]} />
        </mesh>
        <mesh
          position={[-1.2, 0.65, -1.65]}
          rotation={[0, 0, Math.PI / 2]}
          material={materials.copperPipe}
        >
          <cylinderGeometry args={[0.028, 0.028, 1.6, 10]} />
        </mesh>
      </group>

      <group ref={finishRef}>
        <mesh position={[0.1, 0.375, 0]} receiveShadow material={materials.stonePaver}>
          <boxGeometry args={[6.4, 0.04, 4.0]} />
        </mesh>
        <mesh position={[0.3, 2.09, 0.1]} material={materials.timber}>
          <boxGeometry args={[7.1, 0.04, 4.5]} />
        </mesh>
        {[-2.8, -2.55, -2.3, -2.05].map((x) => (
          <mesh
            key={`louver-${x}`}
            position={[x, 1.18, 2.0]}
            castShadow
            material={materials.timber}
          >
            <boxGeometry args={[0.06, 1.62, 0.12]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
