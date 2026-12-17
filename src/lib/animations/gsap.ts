import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

/**
 * Registers GSAP plugins once on the client and sets architectural easing defaults.
 */
export function ensureGsapRegistered(): void {
  if (typeof window === 'undefined' || isRegistered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({
    ease: 'power3.out',
    duration: 0.75,
  });
  isRegistered = true;
}

/**
 * Detects touch / coarse pointer devices so expensive hover/cursor magnetics are disabled.
 */
export function isCoarsePointerDevice(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }
  return window.matchMedia('(pointer: coarse)').matches || !window.matchMedia('(hover: hover)').matches;
}

export { gsap, ScrollTrigger };
