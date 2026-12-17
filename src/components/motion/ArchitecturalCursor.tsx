import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapRegistered, gsap, isCoarsePointerDevice } from '@/lib/animations/gsap';

/**
 * Subtle architectural pointer indicator on desktop fine-pointer devices.
 * Automatically disabled on touch devices and under prefers-reduced-motion.
 */
export function ArchitecturalCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState<boolean>(false);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || isCoarsePointerDevice()) {
      setEnabled(false);
      return;
    }
    setEnabled(true);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled || !ringRef.current || !dotRef.current) return;

    ensureGsapRegistered();

    const ring = ringRef.current;
    const dot = dotRef.current;

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    const onMove = (event: PointerEvent): void => {
      ring.style.opacity = '1';
      dot.style.opacity = '1';
      ringX(event.clientX);
      ringY(event.clientY);
      dotX(event.clientX);
      dotY(event.clientY);
    };

    const onOver = (event: MouseEvent): void => {
      const target = event.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest('a, button, [role="tab"], input, select'));
      gsap.to(ring, {
        scale: isInteractive ? 1.45 : 1,
        borderColor: isInteractive ? '#F29D38' : '#2684B8',
        duration: 0.2,
      });
    };

    const onLeave = (): void => {
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      <div
        ref={ringRef}
        style={{ opacity: 0, transform: 'translate(-50%, -50%)' }}
        className="fixed left-0 top-0 -ml-3 -mt-3 h-6 w-6 rounded-full border border-sky/75 transition-opacity"
      />
      <div
        ref={dotRef}
        style={{ opacity: 0, transform: 'translate(-50%, -50%)' }}
        className="fixed left-0 top-0 -ml-[2px] -mt-[2px] h-1 w-1 rounded-full bg-slate"
      />
    </div>
  );
}
