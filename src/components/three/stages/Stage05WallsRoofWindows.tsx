import { useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageWindow, type ArchitecturalMaterialSet } from './stageAssets';

export interface StageRefProps {
  progressRef: RefObject<number>;
  materials: ArchitecturalMaterialSet;
}

/**
 * Stage 05: Masonry brick infill walls (transitioning to mineral plaster finish),
 * insulated parapet roof deck, and recessed low-E structural glazing.
 */
export function Stage05WallsRoofWindows({ progressRef, materials }: StageRefProps) {
  const rootRef = useRef<THREE.Group>(null);
  const groundWallsRef = useRef<THREE.Group>(null);
  const upperWallsRef = useRef<THREE.Group>(null);
  const roofRef = useRef<THREE.Group>(null);
  const windowsRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const p = progressRef.current;
    const walls = stageWindow(p, 0.56, 0.66);
    const roof = stageWindow(p, 0.62, 0.71);
    const windows = stageWindow(p, 0.66, 0.74);
    const usePlaster = stageWindow(p, 0.75, 0.85) > 0.5;

    if (!rootRef.current) return;
    rootRef.current.visible = walls > 0.01;
    if (!rootRef.current.visible) return;

    const targetMat = usePlaster ? materials.plaster : materials.brick;

    if (groundWallsRef.current) {
      groundWallsRef.current.scale.set(1, walls, 1);
      groundWallsRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh) child.material = targetMat;
      });
    }
    if (upperWallsRef.current) {
      upperWallsRef.current.scale.set(1, walls, 1);
      upperWallsRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh) child.material = targetMat;
      });
    }
    if (roofRef.current) {
      roofRef.current.visible = roof > 0.01;
      roofRef.current.scale.set(roof, 1, roof);
    }
    if (windowsRef.current) {
      windowsRef.current.visible = windows > 0.01;
      windowsRef.current.scale.set(windows, 1, windows);
    }
  });

  return (
    <group ref={rootRef} name="stage-05-walls-roof-windows" visible={false}>
      <group ref={groundWallsRef} position={[0, 0.36, 0]}>
        <mesh position={[-3.2, 0.83, 0]} castShadow receiveShadow material={materials.brick}>
          <boxGeometry args={[0.24, 1.66, 3.85]} />
        </mesh>
        <mesh position={[-1.4, 0.83, -2.0]} castShadow receiveShadow material={materials.brick}>
          <boxGeometry args={[3.4, 1.66, 0.24]} />
        </mesh>
      </group>

      <group ref={upperWallsRef} position={[0, 2.32, 0]}>
        <mesh position={[-1.3, 0.775, 2.0]} castShadow receiveShadow material={materials.brick}>
          <boxGeometry args={[3.6, 1.55, 0.22]} />
        </mesh>
        <mesh position={[0.3, 0.775, -2.0]} castShadow receiveShadow material={materials.brick}>
          <boxGeometry args={[6.4, 1.55, 0.22]} />
        </mesh>
        <mesh position={[3.2, 0.775, -0.3]} castShadow receiveShadow material={materials.brick}>
          <boxGeometry args={[0.22, 1.55, 3.2]} />
        </mesh>
      </group>

      <group ref={roofRef}>
        <mesh position={[0.3, 3.98, 0.1]} castShadow receiveShadow material={materials.concrete}>
          <boxGeometry args={[7.6, 0.22, 4.9]} />
        </mesh>
        <mesh position={[0.3, 4.12, 0.1]} material={materials.slateSteel}>
          <boxGeometry args={[7.66, 0.06, 4.96]} />
        </mesh>
      </group>

      <group ref={windowsRef}>
        <mesh position={[1.45, 1.18, 1.96]} material={materials.glazing}>
          <boxGeometry args={[3.1, 1.56, 0.05]} />
        </mesh>
        <mesh position={[1.45, 1.18, 1.96]} material={materials.rebarSteel}>
          <boxGeometry args={[0.05, 1.58, 0.08]} />
        </mesh>
        <mesh position={[1.85, 3.08, 1.98]} material={materials.glazing}>
          <boxGeometry args={[2.5, 1.46, 0.05]} />
        </mesh>
        <mesh position={[3.18, 3.08, 1.6]} material={materials.glazing}>
          <boxGeometry args={[0.05, 1.46, 0.72]} />
        </mesh>
      </group>
    </group>
  );
}
