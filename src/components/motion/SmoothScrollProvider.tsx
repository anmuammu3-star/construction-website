import { useEffect, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/animations/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { LenisContext } from '@/hooks/useLenis';

export interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Synchronizes a single Lenis instance with GSAP ScrollTrigger via gsap.ticker.
 * Automatically bypassed when the user prefers reduced motion.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    ensureGsapRegistered();

    if (prefersReducedMotion) {
      setLenisInstance(null);
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    setLenisInstance(lenis);
    lenis.on('scroll', ScrollTrigger.update);

    const onRefresh = (): void => {
      lenis.resize();
    };
    ScrollTrigger.addEventListener('refresh', onRefresh);

    const tick = (time: number): void => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      ScrollTrigger.removeEventListener('refresh', onRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, [prefersReducedMotion]);

  return <LenisContext.Provider value={lenisInstance}>{children}</LenisContext.Provider>;
}
