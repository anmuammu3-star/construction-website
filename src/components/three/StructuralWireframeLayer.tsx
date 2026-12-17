import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageWindow } from './stages/stageAssets';

export interface StructuralWireframeLayerProps {
  progressRef: RefObject<number>;
  forceBlueprint?: boolean;
}

/**
 * Ref-driven CAD wireframe overlay tracing structural bounds ahead of solid PBR meshes.
 */
export function StructuralWireframeLayer({
  progressRef,
  forceBlueprint = false,
}: StructuralWireframeLayerProps) {
  const rootRef = useRef<THREE.Group>(null);
  const footRef = useRef<THREE.LineSegments>(null);
  const groundRef = useRef<THREE.LineSegments>(null);
  const upperRef = useRef<THREE.LineSegments>(null);
  const roofRef = useRef<THREE.LineSegments>(null);

  const { footprintGeo, groundVolGeo, upperVolGeo, roofGeo, skyMat, deepMat } = useMemo(() => {
    const makeEdges = (w: number, h: number, d: number) =>
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d));

    return {
      footprintGeo: makeEdges(7.3, 0.28, 4.9),
      groundVolGeo: makeEdges(6.6, 1.72, 4.1),
      upperVolGeo: makeEdges(7.45, 1.62, 4.85),
      roofGeo: makeEdges(7.68, 0.28, 4.98),
      skyMat: new THREE.LineBasicMaterial({
        color: '#2684B8',
        transparent: true,
        opacity: 0.55,
      }),
      deepMat: new THREE.LineBasicMaterial({
        color: '#174A70',
        transparent: true,
        opacity: 0.38,
      }),
    };
  }, []);

  useEffect(() => {
    return () => {
      footprintGeo.dispose();
      groundVolGeo.dispose();
      upperVolGeo.dispose();
      roofGeo.dispose();
      skyMat.dispose();
      deepMat.dispose();
    };
  }, [footprintGeo, groundVolGeo, upperVolGeo, roofGeo, skyMat, deepMat]);

  useFrame(() => {
    const p = progressRef.current;
    const realityFade = forceBlueprint ? 1 : 1 - stageWindow(p, 0.78, 0.94);

    if (!rootRef.current) return;
    rootRef.current.visible = realityFade > 0.02;
    if (!rootRef.current.visible) return;

    skyMat.opacity = 0.58 * realityFade;
    deepMat.opacity = 0.38 * realityFade;

    const f = forceBlueprint ? 1 : stageWindow(p, 0.04, 0.2);
    const g = forceBlueprint ? 1 : stageWindow(p, 0.22, 0.42);
    const u = forceBlueprint ? 1 : stageWindow(p, 0.38, 0.58);
    const r = forceBlueprint ? 1 : stageWindow(p, 0.5, 0.68);

    if (footRef.current) {
      footRef.current.visible = f > 0.01;
      footRef.current.scale.set(f, 1, f);
    }
    if (groundRef.current) {
      groundRef.current.visible = g > 0.01;
      groundRef.current.scale.set(1, g, 1);
    }
    if (upperRef.current) {
      upperRef.current.visible = u > 0.01;
      upperRef.current.scale.set(u, 1, u);
    }
    if (roofRef.current) {
      roofRef.current.visible = r > 0.01;
      roofRef.current.scale.set(r, 1, r);
    }
  });

  return (
    <group ref={rootRef} name="structural-wireframe-overlay">
      <lineSegments ref={footRef} geometry={footprintGeo} material={skyMat} position={[0, 0.16, 0]} />
      <lineSegments ref={groundRef} geometry={groundVolGeo} material={deepMat} position={[0, 1.22, 0]} />
      <lineSegments ref={upperRef} geometry={upperVolGeo} material={skyMat} position={[0.3, 3.04, 0.1]} />
      <lineSegments ref={roofRef} geometry={roofGeo} material={deepMat} position={[0.3, 4.02, 0.1]} />
    </group>
  );
}
