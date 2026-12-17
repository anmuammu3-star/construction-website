import { useEffect, useRef, useState, type RefObject } from 'react';
import { Environment, Lightformer, useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageWindow } from './stages/stageAssets';
import { HouseTransformationScene } from './HouseTransformationScene';

const RESIDENCE_GLB_URL = '/assets/models/sakric-residence.glb';
const DRACO_DECODER_PATH = 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/';

interface ObjectStageRule {
  readonly name: string;
  readonly start: number;
  readonly end: number;
  readonly hideAfter?: number;
  readonly axis?: 'y' | 'xz' | 'all';
}

const OBJECT_STAGE_RULES: readonly ObjectStageRule[] = [
  { name: '01_Terrain', start: 0.0, end: 0.05, axis: 'all' },
  { name: '02_Excavation', start: 0.12, end: 0.26, axis: 'xz' },
  { name: '03_Footings', start: 0.24, end: 0.34, axis: 'y' },
  { name: '04_Foundation_Beams', start: 0.28, end: 0.38, axis: 'y' },
  { name: '05_Reinforcement', start: 0.25, end: 0.4, hideAfter: 0.48, axis: 'y' },
  { name: '08_Ground_Floor_Slab', start: 0.34, end: 0.44, axis: 'xz' },
  { name: '06_Ground_Floor_Columns', start: 0.4, end: 0.5, axis: 'y' },
  { name: '07_Ground_Floor_Beams', start: 0.46, end: 0.53, axis: 'all' },
  { name: '11_Upper_Floor_Slab', start: 0.47, end: 0.56, axis: 'xz' },
  { name: '10_Upper_Floor_Columns', start: 0.51, end: 0.59, axis: 'y' },
  { name: '09_Brick_Walls', start: 0.56, end: 0.67, axis: 'y' },
  { name: '12_Roof_Structure', start: 0.62, end: 0.72, axis: 'xz' },
  { name: '13_Windows_Doors', start: 0.66, end: 0.75, axis: 'all' },
  { name: '15_Interior_Elements', start: 0.71, end: 0.85, axis: 'y' },
  { name: '14_Exterior_Finishing', start: 0.73, end: 0.86, axis: 'all' },
  { name: '16_Landscape_Vegetation', start: 0.86, end: 0.98, axis: 'all' },
];

const DAY_SKY = new THREE.Color('#F8FAFC');
const DUSK_SKY = new THREE.Color('#DCEAF4');

function ProgressiveGlbResidence({ progressRef }: { progressRef: RefObject<number> }) {
  const { scene } = useGLTF(RESIDENCE_GLB_URL, DRACO_DECODER_PATH);
  const bgRef = useRef<THREE.Color>(null);

  useEffect(() => {
    scene.traverse((node) => {
      if (node instanceof THREE.Mesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
  }, [scene]);

  useFrame(() => {
    const p = progressRef.current;
    const dusk = stageWindow(p, 0.74, 0.98);
    if (bgRef.current) {
      bgRef.current.copy(DAY_SKY).lerp(DUSK_SKY, dusk);
    }

    for (const rule of OBJECT_STAGE_RULES) {
      const obj = scene.getObjectByName(rule.name);
      if (!obj) continue;

      const factor = stageWindow(p, rule.start, rule.end);
      const hiddenLater = rule.hideAfter !== undefined && p >= rule.hideAfter;
      obj.visible = factor > 0.01 && !hiddenLater;

      if (obj.visible) {
        if (rule.axis === 'y') obj.scale.set(1, factor, 1);
        else if (rule.axis === 'xz') obj.scale.set(factor, 1, factor);
        else obj.scale.setScalar(factor);
      }
    }
  });

  return (
    <>
      <color ref={bgRef} attach="background" args={['#F8FAFC']} />
      <ambientLight intensity={0.8} color="#FFFFFF" />
      <directionalLight position={[12, 17, 9]} intensity={1.38} castShadow />
      <directionalLight position={[-10, 8, -8]} intensity={0.48} color="#DCEAF4" />
      <Environment resolution={128} frames={1} environmentIntensity={0.4}>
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
      </Environment>
      <primitive object={scene} position={[0, -0.45, 0]} />
    </>
  );
}

/**
 * Checks whether the compiled Blender GLB exists as a real glTF binary (`glTF` magic header).
 * If absent, renders the photorealistic procedural 7-stage architectural scene seamlessly.
 */
export function GlbResidenceBridge({
  progressRef,
  forceBlueprint = false,
}: {
  progressRef: RefObject<number>;
  forceBlueprint?: boolean;
}) {
  const [glbReady, setGlbReady] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    fetch(RESIDENCE_GLB_URL, { headers: { Range: 'bytes=0-3' } })
      .then(async (res) => {
        if (!active || !res.ok) return;
        const buf = await res.arrayBuffer();
        const bytes = new Uint8Array(buf);
        const isGlbMagic =
          bytes.length >= 4 &&
          bytes[0] === 0x67 &&
          bytes[1] === 0x6c &&
          bytes[2] === 0x54 &&
          bytes[3] === 0x46;
        if (isGlbMagic) {
          setGlbReady(true);
        }
      })
      .catch(() => {
        // Fallback to procedural 7-stage scene
      });

    return () => {
      active = false;
    };
  }, []);

  if (glbReady) {
    return <ProgressiveGlbResidence progressRef={progressRef} />;
  }

  return <HouseTransformationScene progressRef={progressRef} forceBlueprint={forceBlueprint} />;
}
