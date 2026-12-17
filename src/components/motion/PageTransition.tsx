import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/animations/gsap';

export interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Smooth, non-blocking GSAP entrance transition on route change that refreshes
 * ScrollTrigger measurements without interfering with React Router or browser history.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!wrapperRef.current) return;

    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapperRef.current,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        },
      );
    }, wrapperRef);

    return () => {
      ctx.revert();
    };
  }, [pathname, prefersReducedMotion]);

  return (
    <div ref={wrapperRef} key={pathname} className="w-full">
      {children}
    </div>
  );
}
