import { useEffect, type DependencyList, type RefObject } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/animations/gsap';
import { useReducedMotion } from './useReducedMotion';

/**
 * Scopes GSAP + ScrollTrigger animations to a container ref with automatic cleanup.
 * Skips animation setup when the user prefers reduced motion.
 */
export function useScrollTrigger(
  scopeRef: RefObject<HTMLElement | null>,
  setup: (context: gsap.Context) => void,
  deps: DependencyList = [],
): void {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !scopeRef.current) {
      return;
    }

    ensureGsapRegistered();
    const ctx = gsap.context((self) => {
      setup(self);
    }, scopeRef);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion, scopeRef, ...deps]);
}
