import { useRef, type RefObject } from 'react';
import { Environment, Lightformer } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageWindow, useArchitecturalMaterials } from './stages/stageAssets';
import { Stage01EmptyLand } from './stages/Stage01EmptyLand';
import { Stage02SiteExcavation } from './stages/Stage02SiteExcavation';
import { Stage03FoundationRebar } from './stages/Stage03FoundationRebar';
import { Stage04ColumnsBeamsSlabs } from './stages/Stage04ColumnsBeamsSlabs';
import { Stage05WallsRoofWindows } from './stages/Stage05WallsRoofWindows';
import { Stage06MepFlooringFinishing } from './stages/Stage06MepFlooringFinishing';
import { Stage07CompletedHouse } from './stages/Stage07CompletedHouse';
import { StructuralWireframeLayer } from './StructuralWireframeLayer';

export interface HouseTransformationSceneProps {
  /** Shared ref progress [0, 1] read directly inside useFrame with zero React re-renders. */
  progressRef: RefObject<number>;
  forceBlueprint?: boolean;
}

const DAY_SKY = new THREE.Color('#F8FAFC');
const DUSK_SKY = new THREE.Color('#DCEAF4');
const SUN_DAY = new THREE.Color('#FFFDF9');
const SUN_DUSK = new THREE.Color('#FFEAD0');

/**
 * Ref-driven photorealistic 7-stage documentary scene with Daylight -> Arctic Dusk
 * lighting transition and zero per-frame React reconciliations.
 */
export function HouseTransformationScene({
  progressRef,
  forceBlueprint = false,
}: HouseTransformationSceneProps) {
  const materials = useArchitecturalMaterials();
  const bgRef = useRef<THREE.Color>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const interiorLightRef = useRef<THREE.PointLight>(null);
  const interiorGlowMeshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    const dusk = stageWindow(progressRef.current, 0.74, 0.98);

    if (bgRef.current) {
      bgRef.current.copy(DAY_SKY).lerp(DUSK_SKY, dusk);
    }
    if (fogRef.current) {
      fogRef.current.color.copy(DAY_SKY).lerp(DUSK_SKY, dusk);
    }
    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(0.84, 0.56, dusk);
    }
    if (sunRef.current) {
      sunRef.current.position.set(
        THREE.MathUtils.lerp(12, 15, dusk),
        THREE.MathUtils.lerp(17, 7.5, dusk),
        THREE.MathUtils.lerp(9, -6, dusk),
      );
      sunRef.current.intensity = THREE.MathUtils.lerp(1.42, 0.98, dusk);
      sunRef.current.color.copy(SUN_DAY).lerp(SUN_DUSK, dusk);
    }
    if (interiorLightRef.current) {
      interiorLightRef.current.intensity = dusk * 4.2;
    }
    if (interiorGlowMeshRef.current) {
      interiorGlowMeshRef.current.visible = dusk > 0.05;
    }
    materials.interiorGlow.emissiveIntensity = dusk * 1.35;
  });

  return (
    <>
      <color ref={bgRef} attach="background" args={['#F8FAFC']} />
      <fog ref={fogRef} attach="fog" args={['#F8FAFC', 22, 48]} />

      <ambientLight ref={ambientRef} intensity={0.84} color="#FFFFFF" />
      <directionalLight
        ref={sunRef}
        position={[12, 17, 9]}
        intensity={1.42}
        color="#FFFDF9"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={46}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-10, 8, -8]} intensity={0.48} color="#DCEAF4" />
      <pointLight
        ref={interiorLightRef}
        position={[0.6, 1.35, 0.6]}
        intensity={0}
        distance={9}
        decay={2}
        color="#FFD7A3"
      />

      <Environment resolution={128} frames={1} environmentIntensity={0.42}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#FFFFFF"
          position={[0, 10, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[20, 20, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#DCEAF4"
          position={[-12, 4, -8]}
          rotation={[0, Math.PI / 4, 0]}
          scale={[16, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#F8FAFC"
          position={[12, 5, 8]}
          rotation={[0, -Math.PI / 4, 0]}
          scale={[14, 8, 1]}
        />
      </Environment>

      <group position={[0, -0.45, 0]}>
        <Stage01EmptyLand progressRef={progressRef} materials={materials} />
        <Stage02SiteExcavation progressRef={progressRef} materials={materials} />
        <Stage03FoundationRebar progressRef={progressRef} materials={materials} />
        <Stage04ColumnsBeamsSlabs progressRef={progressRef} materials={materials} />
        <Stage05WallsRoofWindows progressRef={progressRef} materials={materials} />
        <Stage06MepFlooringFinishing progressRef={progressRef} materials={materials} />
        <Stage07CompletedHouse progressRef={progressRef} materials={materials} />
        <StructuralWireframeLayer progressRef={progressRef} forceBlueprint={forceBlueprint} />

        <mesh
          ref={interiorGlowMeshRef}
          position={[0.9, 1.98, 0.4]}
          material={materials.interiorGlow}
          visible={false}
        >
          <boxGeometry args={[2.6, 0.05, 1.8]} />
        </mesh>
      </group>
    </>
  );
}
