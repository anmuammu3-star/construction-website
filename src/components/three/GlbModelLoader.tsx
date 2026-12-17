import { useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const DEFAULT_DRACO_DECODER_PATH = 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/';

export interface GlbModelLoaderProps {
  url: string;
  dracoDecoderPath?: string;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

/**
 * Draco-enabled Drei GLTF/GLB loader with automatic geometry/material disposal on unmount.
 */
export function GlbModelLoader({
  url,
  dracoDecoderPath = DEFAULT_DRACO_DECODER_PATH,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: GlbModelLoaderProps) {
  const { scene } = useGLTF(url, dracoDecoderPath);

  useEffect(() => {
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    return () => {
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((mat) => mat.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
    };
  }, [scene]);

  return <primitive object={scene} scale={scale} position={position} rotation={rotation} />;
}
