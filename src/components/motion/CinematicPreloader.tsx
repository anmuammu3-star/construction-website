import { useEffect, useRef, useState } from 'react';
import { BRAND_CONFIG } from '@/config/brand';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapRegistered, gsap } from '@/lib/animations/gsap';

const PRELOADER_SESSION_KEY = 'sakric_preloader_seen';

export interface CinematicPreloaderProps {
  onComplete?: () => void;
}

/**
 * Architectural opening preloader featuring a geometric logo reveal, masked brand typography,
 * and a slate-blue datum line sweep before lifting via clip-path.
 * Automatically bypassed under prefers-reduced-motion or repeat intra-session navigation.
 */
export function CinematicPreloader({ onComplete }: CinematicPreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  const rootRef = useRef<HTMLDivElement | null>(null);
  const logoBoxRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLSpanElement | null>(null);
  const metaRef = useRef<HTMLSpanElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || dismissed || !rootRef.current) {
      if (!dismissed) {
        setDismissed(true);
      }
      onComplete?.();
      return;
    }

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          try {
            window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
          } catch {
            // Ignore storage restrictions
          }
          setDismissed(true);
          onComplete?.();
        },
      });

      tl.fromTo(
        logoBoxRef.current,
        { scale: 0.84, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.36, ease: 'power3.out' },
      )
        .fromTo(
          [wordmarkRef.current, metaRef.current],
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.42, stagger: 0.08, ease: 'power3.out' },
          '-=0.18',
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.48, ease: 'power2.inOut' },
          '-=0.22',
        )
        .to(rootRef.current, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.52,
          ease: 'power3.inOut',
          delay: 0.08,
        });
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [dismissed, onComplete, prefersReducedMotion]);

  if (dismissed || prefersReducedMotion) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-canvas px-6"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div className="flex w-full max-w-md flex-col items-center">
        <div className="flex items-center gap-4">
          <div
            ref={logoBoxRef}
            className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-xs)] border border-slate bg-surface font-mono text-sm font-semibold text-slate"
          >
            SC
          </div>

          <div className="flex flex-col">
            <div className="overflow-hidden">
              <span
                ref={wordmarkRef}
                className="block text-base font-semibold tracking-[0.12em] text-charcoal sm:text-lg"
              >
                {BRAND_CONFIG.name}
              </span>
            </div>
            <div className="overflow-hidden">
              <span
                ref={metaRef}
                className="mt-0.5 block font-mono text-[11px] tracking-[0.1em] text-muted"
              >
                ARCHITECTURAL ENGINEERING · SINCE {BRAND_CONFIG.establishedYear} (DEMO)
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 h-[2px] w-full overflow-hidden bg-surface">
          <div ref={lineRef} className="h-full w-full origin-left bg-sky" />
        </div>
      </div>
    </div>
  );
}
