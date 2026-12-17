import { useEffect, useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapRegistered, gsap, isCoarsePointerDevice } from '@/lib/animations/gsap';
import { cn } from '@/lib/utils/cn';

export interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Subtle magnetic pointer pull powered by gsap.quickTo.
 * Automatically disabled on touch/coarse-pointer devices and under prefers-reduced-motion.
 */
export function Magnetic({ children, strength = 0.24, className }: MagneticProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || prefersReducedMotion || isCoarsePointerDevice()) {
      return;
    }

    ensureGsapRegistered();

    const moveX = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const moveY = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const handlePointerMove = (event: PointerEvent): void => {
      const rect = el.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      moveX(relX * strength);
      moveY(relY * strength);
    };

    const handlePointerLeave = (): void => {
      moveX(0);
      moveY(0);
    };

    el.addEventListener('pointermove', handlePointerMove);
    el.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerleave', handlePointerLeave);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [prefersReducedMotion, strength]);

  return (
    <div ref={wrapperRef} className={cn('inline-block', className)}>
      {children}
    </div>
  );
}
