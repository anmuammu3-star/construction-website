import { useEffect, useRef, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { DOCUMENTARY_STAGES, type ArchitecturalHotspot } from '@/data/constructionStory';
import { isCoarsePointerDevice } from '@/lib/animations/gsap';

export interface CameraRigProps {
  /** Ref progress [0, 1] read inside useFrame with zero React re-renders. */
  progressRef: RefObject<number>;
  /** Optional Stage 07 architectural hotspot camera target override. */
  focusedHotspot?: ArchitecturalHotspot | null;
  /** Exposes R3F invalidate() so ScrollTrigger can trigger on-demand renders. */
  onBindInvalidate?: (invalidateFn: () => void) => void;
  reducedMotion?: boolean;
}

const TEMP_POS = new THREE.Vector3();
const TEMP_TARGET = new THREE.Vector3();

/**
 * Shared PerspectiveCamera controller interpolating smoothly across all 7 stage keyframes
 * or flying into Stage 07 architectural inspection hotspots.
 */
export function CameraRig({
  progressRef,
  focusedHotspot = null,
  onBindInvalidate,
  reducedMotion = false,
}: CameraRigProps) {
  const { camera, invalidate } = useThree();
  const currentPos = useRef(new THREE.Vector3(...DOCUMENTARY_STAGES[0].camera.position));
  const currentTarget = useRef(new THREE.Vector3(...DOCUMENTARY_STAGES[0].camera.target));
  const currentFov = useRef<number>(DOCUMENTARY_STAGES[0].camera.fov);
  const pointerOffset = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    onBindInvalidate?.(invalidate);
    invalidate();
  }, [invalidate, onBindInvalidate, focusedHotspot]);

  useEffect(() => {
    if (reducedMotion || isCoarsePointerDevice()) return;

    const handlePointerMove = (e: PointerEvent): void => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 0.55;
      const ny = (e.clientY / window.innerHeight - 0.5) * 0.35;
      pointerOffset.current = { x: nx, y: ny };
      invalidate();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [reducedMotion, invalidate]);

  useFrame((_, delta) => {
    const px = reducedMotion ? 0 : pointerOffset.current.x;
    const py = reducedMotion ? 0 : pointerOffset.current.y;
    let targetFov: number;

    if (focusedHotspot) {
      TEMP_POS.set(
        focusedHotspot.focusCamera.position[0] + px * 0.4,
        focusedHotspot.focusCamera.position[1] - py * 0.4,
        focusedHotspot.focusCamera.position[2],
      );
      TEMP_TARGET.set(...focusedHotspot.focusCamera.target);
      targetFov = focusedHotspot.focusCamera.fov;
    } else {
      const clamped = Math.min(1, Math.max(0, progressRef.current));
      const maxSeg = DOCUMENTARY_STAGES.length - 1;
      const scaled = clamped * maxSeg;
      const idx = Math.min(maxSeg - 1, Math.floor(scaled));
      const alpha = scaled - idx;
      const smoothAlpha = alpha * alpha * (3 - 2 * alpha);

      const fromCam = DOCUMENTARY_STAGES[idx].camera;
      const toCam = DOCUMENTARY_STAGES[idx + 1].camera;

      TEMP_POS.set(
        THREE.MathUtils.lerp(fromCam.position[0], toCam.position[0], smoothAlpha) + px,
        THREE.MathUtils.lerp(fromCam.position[1], toCam.position[1], smoothAlpha) - py,
        THREE.MathUtils.lerp(fromCam.position[2], toCam.position[2], smoothAlpha),
      );
      TEMP_TARGET.set(
        THREE.MathUtils.lerp(fromCam.target[0], toCam.target[0], smoothAlpha),
        THREE.MathUtils.lerp(fromCam.target[1], toCam.target[1], smoothAlpha),
        THREE.MathUtils.lerp(fromCam.target[2], toCam.target[2], smoothAlpha),
      );
      targetFov = THREE.MathUtils.lerp(fromCam.fov, toCam.fov, smoothAlpha);
    }

    const factor = reducedMotion ? 1 : 1 - Math.exp(-delta * 6.5);

    currentPos.current.lerp(TEMP_POS, factor);
    currentTarget.current.lerp(TEMP_TARGET, factor);
    currentFov.current = THREE.MathUtils.lerp(currentFov.current, targetFov, factor);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentTarget.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      if (Math.abs(camera.fov - currentFov.current) > 0.005) {
        camera.fov = currentFov.current;
        camera.updateProjectionMatrix();
      }
    }

    const posDelta = currentPos.current.distanceToSquared(TEMP_POS);
    const targetDelta = currentTarget.current.distanceToSquared(TEMP_TARGET);
    const fovDelta = Math.abs(currentFov.current - targetFov);

    if (!reducedMotion && (posDelta > 0.0001 || targetDelta > 0.0001 || fovDelta > 0.01)) {
      invalidate();
    }
  });

  return null;
}
