import { useCallback, useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { useLenis } from '@/hooks/useLenis';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/animations/gsap';
import { cn } from '@/lib/utils/cn';

export interface ExecutionChapter {
  readonly code: string;
  readonly discipline: string;
  readonly title: string;
  readonly summary: string;
  readonly specNote: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export interface PhotoChaptersProps {
  eyebrow: string;
  heading: string;
  chapters: readonly ExecutionChapter[];
}

/**
 * Scroll-driven sticky architectural photo-chapters moment:
 * Full-width daylight photographs uncover upward via composited clip-path + scale settle
 * inside a native CSS sticky stage (zero GSAP pin-spacer DOM mutations).
 */
export function PhotoChapters({ eyebrow, heading, chapters }: PhotoChaptersProps) {
  const isTabletOrDesktop = useMediaQuery('md');
  const prefersReducedMotion = useReducedMotion();
  const useStickyMode = isTabletOrDesktop && !prefersReducedMotion;
  const lenis = useLenis();

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const count = chapters.length;

  useEffect(() => {
    if (!useStickyMode || !trackRef.current) {
      triggerRef.current = null;
      return;
    }

    ensureGsapRegistered();

    const draw = (progress: number): void => {
      const seg = 1 / count;
      let current = 0;

      for (let i = 0; i < count; i += 1) {
        const layer = layerRefs.current[i];
        if (!layer) continue;

        if (i === 0) {
          layer.style.clipPath = 'inset(0% 0% 0% 0%)';
          layer.style.transform = 'scale(1)';
          continue;
        }

        const raw = (progress - (i - 0.35) * seg) / (0.5 * seg);
        const clamped = Math.min(1, Math.max(0, raw));
        const eased = 1 - Math.pow(1 - clamped, 3);

        const insetTop = (1 - eased) * 100;
        const scale = 1.05 - 0.05 * eased;

        layer.style.clipPath = `inset(${insetTop.toFixed(2)}% 0% 0% 0%)`;
        layer.style.transform = `scale(${scale.toFixed(4)})`;

        if (clamped >= 0.45) {
          current = i;
        }
      }

      setActiveIndex(current);
    };

    draw(0);

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => draw(self.progress),
      });
      triggerRef.current = st;
    }, trackRef);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, [count, useStickyMode]);

  const jumpToChapter = useCallback(
    (idx: number) => {
      if (!useStickyMode || !triggerRef.current) {
        setActiveIndex(idx);
        return;
      }
      const st = triggerRef.current;
      const targetProgress = idx === 0 ? 0.02 : (idx + 0.25) / count;
      const y = st.start + (st.end - st.start) * targetProgress;
      if (lenis) {
        lenis.scrollTo(y, { duration: 0.8 });
      } else {
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    },
    [count, lenis, useStickyMode],
  );

  const activeChapter = chapters[activeIndex] ?? chapters[0];

  if (!useStickyMode) {
    return (
      <section className="relative w-full border-t border-hairline bg-canvas py-[var(--section-space-lg)]">
        <Container>
          <Heading as="h2" scale="eyebrow">
            {eyebrow}
          </Heading>
          <Heading as="h3" scale="title" className="mt-3 max-w-3xl">
            {heading}
          </Heading>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {chapters.map((chapter) => (
              <div key={chapter.code} className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-[var(--radius-xs)] border border-hairline">
                  <img
                    src={chapter.imageSrc}
                    width={1600}
                    height={900}
                    alt={chapter.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="border-t border-hairline pt-4">
                  <p className="font-mono text-xs text-sky">
                    {chapter.code} · {chapter.discipline}
                  </p>
                  <h4 className="mt-1.5 font-display text-xl font-medium text-charcoal">
                    {chapter.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-graphite">{chapter.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      aria-label={heading}
      ref={trackRef}
      style={{ height: `${count * 78}svh` }}
      className="relative w-full border-t border-hairline bg-canvas"
    >
      <div className="sticky top-[var(--header-height)] flex h-[calc(100svh-var(--header-height))] w-full flex-col justify-between py-6 lg:py-8">
        <Container className="flex flex-1 flex-col justify-between gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Heading as="h2" scale="eyebrow">
                {eyebrow}
              </Heading>
              <Heading as="h3" scale="section" className="mt-1.5 max-w-3xl">
                {heading}
              </Heading>
            </div>

            <div className="flex items-center gap-2">
              {chapters.map((ch, idx) => (
                <button
                  key={ch.code}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className={cn(
                    'min-h-[34px] rounded-[var(--radius-xs)] border px-2.5 font-mono text-xs tabular-nums transition-colors cursor-pointer',
                    idx === activeIndex
                      ? 'border-sky bg-sky text-white'
                      : 'border-hairline bg-elevated text-slate hover:border-sky',
                  )}
                >
                  {ch.code}
                </button>
              ))}
            </div>
          </div>

          <div className="relative flex-1 overflow-hidden rounded-[var(--radius-xs)] border border-hairline bg-stone/35">
            {chapters.map((chapter, idx) => (
              <div
                key={chapter.code}
                ref={(el) => {
                  layerRefs.current[idx] = el;
                }}
                style={{
                  clipPath: idx === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
                  transform: idx === 0 ? 'scale(1)' : 'scale(1.05)',
                }}
                className="absolute inset-0 h-full w-full will-change-[clip-path,transform]"
              >
                <img
                  src={chapter.imageSrc}
                  width={1600}
                  height={900}
                  alt={chapter.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}

            {/* Solid Architectural Specification Panel (no gradient scrim over photo) */}
            <div className="absolute bottom-5 left-5 right-5 z-20 max-w-lg rounded-[var(--radius-xs)] border border-hairline bg-canvas p-5 shadow-[var(--shadow-stage)] sm:bottom-7 sm:left-7 sm:right-auto sm:p-6">
              <div className="flex items-center justify-between gap-4 font-mono text-xs">
                <span className="text-sky">
                  {activeChapter.code} · {activeChapter.discipline}
                </span>
                <span className="tabular-nums text-muted">
                  0{activeIndex + 1} / 0{count}
                </span>
              </div>
              <h4 className="mt-2 font-display text-xl font-medium tracking-[-0.02em] text-charcoal sm:text-2xl">
                {activeChapter.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-graphite">{activeChapter.summary}</p>
              <p className="mt-3 border-t border-hairline pt-2.5 font-mono text-xs text-slate">
                {activeChapter.specNote}
              </p>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
