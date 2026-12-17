import { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/animations/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Subtle 2px slate-blue scroll progress bar anchored under the navigation chrome.
 */
export function ScrollProgressLine() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !barRef.current) {
      return;
    }

    ensureGsapRegistered();

    const tween = gsap.to(barRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-sky"
      />
    </div>
  );
}
