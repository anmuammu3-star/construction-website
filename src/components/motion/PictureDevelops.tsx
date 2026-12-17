import { useEffect, useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/animations/gsap';
import { cn } from '@/lib/utils/cn';

export interface PictureDevelopsProps {
  children: ReactNode;
  className?: string;
}

/**
 * Film-inspired architectural reveal (`picture-develops`):
 * Smoothly transitions a still frame from faint monochrome architectural print
 * into calibrated Arctic daylight color as it enters the viewport.
 */
export function PictureDevelops({ children, className }: PictureDevelopsProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = frameRef.current;
    if (!el || prefersReducedMotion) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          filter: 'grayscale(100%) contrast(1.06) brightness(1.08)',
          opacity: 0.72,
          scale: 1.03,
        },
        {
          filter: 'grayscale(0%) contrast(1) brightness(1)',
          opacity: 1,
          scale: 1,
          duration: 1.25,
          ease: 'power2.out',
          clearProps: 'filter,transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        },
      );
    }, el);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll();
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={frameRef} className={cn('will-change-[filter,transform,opacity]', className)}>
      {children}
    </div>
  );
}
