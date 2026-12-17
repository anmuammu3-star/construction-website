import { useMemo } from 'react';
import * as THREE from 'three';

/**
 * Photorealistic PBR material palette calibrated for Arctic Blue neutral daylight
 * and architectural twilight transitions.
 */
export interface ArchitecturalMaterialSet {
  soil: THREE.MeshStandardMaterial;
  grass: THREE.MeshStandardMaterial;
  gravel: THREE.MeshStandardMaterial;
  concrete: THREE.MeshStandardMaterial;
  concreteDark: THREE.MeshStandardMaterial;
  rebarSteel: THREE.MeshStandardMaterial;
  slateSteel: THREE.MeshStandardMaterial;
  brick: THREE.MeshStandardMaterial;
  plaster: THREE.MeshStandardMaterial;
  timber: THREE.MeshStandardMaterial;
  glazing: THREE.MeshPhysicalMaterial;
  copperPipe: THREE.MeshStandardMaterial;
  conduitBlue: THREE.MeshStandardMaterial;
  water: THREE.MeshPhysicalMaterial;
  foliage: THREE.MeshStandardMaterial;
  stonePaver: THREE.MeshStandardMaterial;
  interiorGlow: THREE.MeshStandardMaterial;
}

export function useArchitecturalMaterials(): ArchitecturalMaterialSet {
  return useMemo(
    () => ({
      soil: new THREE.MeshStandardMaterial({
        color: '#CFC8BC',
        roughness: 0.95,
        metalness: 0.0,
      }),
      grass: new THREE.MeshStandardMaterial({
        color: '#C7D3C5',
        roughness: 0.9,
        metalness: 0.0,
      }),
      gravel: new THREE.MeshStandardMaterial({
        color: '#BCC4CC',
        roughness: 0.93,
        metalness: 0.04,
      }),
      concrete: new THREE.MeshStandardMaterial({
        color: '#D9DFE5',
        roughness: 0.78,
        metalness: 0.04,
      }),
      concreteDark: new THREE.MeshStandardMaterial({
        color: '#A9B5C0',
        roughness: 0.84,
        metalness: 0.06,
      }),
      rebarSteel: new THREE.MeshStandardMaterial({
        color: '#3D4B59',
        roughness: 0.38,
        metalness: 0.78,
      }),
      slateSteel: new THREE.MeshStandardMaterial({
        color: '#174A70',
        roughness: 0.32,
        metalness: 0.68,
      }),
      brick: new THREE.MeshStandardMaterial({
        color: '#C5B6A8',
        roughness: 0.86,
        metalness: 0.02,
      }),
      plaster: new THREE.MeshStandardMaterial({
        color: '#F8FAFC',
        roughness: 0.68,
        metalness: 0.01,
      }),
      timber: new THREE.MeshStandardMaterial({
        color: '#967458',
        roughness: 0.62,
        metalness: 0.03,
      }),
      glazing: new THREE.MeshPhysicalMaterial({
        color: '#CBE1F0',
        roughness: 0.05,
        metalness: 0.08,
        reflectivity: 0.92,
        clearcoat: 0.65,
        clearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.44,
      }),
      copperPipe: new THREE.MeshStandardMaterial({
        color: '#8D6A52',
        roughness: 0.3,
        metalness: 0.72,
      }),
      conduitBlue: new THREE.MeshStandardMaterial({
        color: '#2684B8',
        roughness: 0.36,
        metalness: 0.35,
      }),
      water: new THREE.MeshPhysicalMaterial({
        color: '#96C2DC',
        roughness: 0.04,
        metalness: 0.1,
        reflectivity: 0.95,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.78,
      }),
      foliage: new THREE.MeshStandardMaterial({
        color: '#637D6B',
        roughness: 0.82,
        metalness: 0.0,
      }),
      stonePaver: new THREE.MeshStandardMaterial({
        color: '#E6ECF2',
        roughness: 0.76,
        metalness: 0.03,
      }),
      interiorGlow: new THREE.MeshStandardMaterial({
        color: '#FFF4DF',
        emissive: '#F29D38',
        emissiveIntensity: 0.0,
        roughness: 0.4,
      }),
    }),
    [],
  );
}

/**
 * Smoothstep window helper returning [0, 1] inside global progress [start, end].
 */
export function stageWindow(progress: number, start: number, end: number): number {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  const t = (progress - start) / (end - start);
  return t * t * (3 - 2 * t);
}
