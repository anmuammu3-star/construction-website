import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Compass, Crosshair, Eye, X } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import {
  DOCUMENTARY_STAGES,
  STAGE_07_HOTSPOTS,
  TOTAL_DOCUMENTARY_STAGES,
  resolveStageState,
  type ArchitecturalHotspot,
} from '@/data/constructionStory';
import { useLenis } from '@/hooks/useLenis';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/animations/gsap';
import { cn } from '@/lib/utils/cn';
import { DocumentaryLoader } from './DocumentaryLoader';
import { FullScreenVideoBackdrop } from './FullScreenVideoBackdrop';
import { ImageSequenceCanvas } from './ImageSequenceCanvas';

const loadViewport3D = () =>
  import('./DocumentaryViewport3D').then((mod) => ({
    default: mod.DocumentaryViewport3D,
  }));

const DocumentaryViewport3D = lazy(loadViewport3D);

export interface FromGroundToGreatnessProps {
  eyebrowLabel?: string;
}

/**
 * "FROM GROUND TO GREATNESS" — Full-Screen Architectural Construction Documentary.
 * Uses ref-driven ScrollTrigger progress to drive Three.js at 60/120fps with zero
 * intermediate React re-renders, plus Stage 07 architectural camera inspection hotspots.
 */
export function FromGroundToGreatness({
  eyebrowLabel = 'From Ground to Greatness',
}: FromGroundToGreatnessProps) {
  const isTabletOrDesktop = useMediaQuery('md');
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();
  const usePinnedScroll = isTabletOrDesktop && !prefersReducedMotion;

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [localProgress, setLocalProgress] = useState<number>(0);
  const [sceneReady, setSceneReady] = useState<boolean>(false);
  const [loadPercent, setLoadPercent] = useState<number>(22);
  const [forceBlueprint, setForceBlueprint] = useState<boolean>(false);
  const [hasVideoLayer, setHasVideoLayer] = useState<boolean>(false);
  const [focusedHotspot, setFocusedHotspot] = useState<ArchitecturalHotspot | null>(null);
  const [mobileEnable3D, setMobileEnable3D] = useState<boolean>(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const pinnedWrapperRef = useRef<HTMLDivElement | null>(null);
  const overlayTextRef = useRef<HTMLDivElement | null>(null);
  const progressBarFillRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(0);
  const lastStageRef = useRef<number>(0);
  const invalidateSceneRef = useRef<(() => void) | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const currentStage = DOCUMENTARY_STAGES[activeIndex];
  const isDusk = activeIndex >= 5;

  // Idle-preload heavy Three.js viewport chunk before user scrolls into section
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => {
        void loadViewport3D();
      });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => void loadViewport3D(), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (sceneReady) {
      setLoadPercent(100);
      return;
    }

    const timer = window.setInterval(() => {
      setLoadPercent((prev) => (prev >= 88 ? 88 : prev + 14));
    }, 140);

    return () => window.clearInterval(timer);
  }, [sceneReady]);

  const syncDomFromProgress = useCallback(
    (rawProgress: number) => {
      const { clampedProgress, activeIndex: nextIdx, localProgress: nextLocal } =
        resolveStageState(rawProgress);

      progressRef.current = clampedProgress;
      invalidateSceneRef.current?.();

      if (sectionRef.current) {
        sectionRef.current.setAttribute('data-progress', clampedProgress.toFixed(3));
      }
      if (progressBarFillRef.current) {
        progressBarFillRef.current.style.transform = `scaleX(${clampedProgress})`;
      }

      if (nextIdx !== lastStageRef.current) {
        lastStageRef.current = nextIdx;
        setActiveIndex(nextIdx);
        if (nextIdx < TOTAL_DOCUMENTARY_STAGES - 1) {
          setFocusedHotspot(null);
        }
      }

      if (hasVideoLayer) {
        setLocalProgress(nextLocal);
      }
    },
    [hasVideoLayer],
  );

  // Continuous pinned ScrollTrigger timeline (forward & reverse) without React state thrash
  useEffect(() => {
    if (!usePinnedScroll || !pinnedWrapperRef.current) {
      scrollTriggerRef.current = null;
      return;
    }

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const proxy = { value: 0 };

      const tween = gsap.to(proxy, {
        value: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: pinnedWrapperRef.current,
          start: 'top top',
          end: '+=560%',
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            syncDomFromProgress(self.progress);
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger ?? null;
    }, pinnedWrapperRef);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [usePinnedScroll, syncDomFromProgress]);

  useEffect(() => {
    if (prefersReducedMotion || !overlayTextRef.current) return;

    ensureGsapRegistered();
    gsap.fromTo(
      overlayTextRef.current,
      { opacity: 0.25, y: 12 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' },
    );
  }, [activeIndex, prefersReducedMotion]);

  const handleStageSelect = useCallback(
    (targetIndex: number) => {
      const clampedIndex = Math.min(TOTAL_DOCUMENTARY_STAGES - 1, Math.max(0, targetIndex));
      const targetProgress =
        clampedIndex === TOTAL_DOCUMENTARY_STAGES - 1
          ? 0.99
          : (clampedIndex + 0.35) / TOTAL_DOCUMENTARY_STAGES;

      setFocusedHotspot(null);

      if (usePinnedScroll && scrollTriggerRef.current) {
        const st = scrollTriggerRef.current;
        const targetScrollY = st.start + (st.end - st.start) * targetProgress;
        if (lenis) {
          lenis.scrollTo(targetScrollY, { duration: 0.9 });
        } else {
          window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
        }
        return;
      }

      syncDomFromProgress(targetProgress);
    },
    [lenis, usePinnedScroll, syncDomFromProgress],
  );

  const handleBindInvalidate = useCallback((fn: () => void) => {
    invalidateSceneRef.current = fn;
  }, []);

  return (
    <section
      ref={sectionRef}
      id="from-ground-to-greatness"
      aria-label="From Ground to Greatness — Full-Screen 7-Stage Construction Documentary"
      data-stage-index={activeIndex + 1}
      data-progress="0.000"
      className="relative w-full overflow-hidden border-t border-hairline bg-canvas"
    >
      {usePinnedScroll ? (
        <div key="pinned-story-host">
          <div ref={pinnedWrapperRef} className="relative h-[100svh] w-full overflow-hidden bg-canvas">
          {/* LAYER 0: Full-Screen Photorealistic 3D Building */}
          <div className="absolute inset-0 z-0 h-full w-full">
            <DocumentaryLoader visible={!sceneReady} progressPercent={loadPercent} />
            <Suspense fallback={null}>
              <DocumentaryViewport3D
                progressRef={progressRef}
                focusedHotspot={focusedHotspot}
                forceBlueprint={forceBlueprint}
                reducedMotion={prefersReducedMotion}
                onBindInvalidate={handleBindInvalidate}
                onSceneReady={() => setSceneReady(true)}
              />
            </Suspense>
          </div>

          {/* LAYER 1: Optional Full-Screen Scroll-Controlled Video */}
          <FullScreenVideoBackdrop
            stage={currentStage}
            localProgress={localProgress}
            onAvailabilityChange={setHasVideoLayer}
          />

          {/* LAYER 2: Minimal Transparent Architectural Overlays */}
          <div className="pointer-events-none relative z-20 flex h-full w-full flex-col justify-between px-[var(--gutter-x)] pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 lg:pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-3 rounded-[var(--radius-xs)] border border-hairline bg-canvas/85 px-3.5 py-2 backdrop-blur-md">
                <span className="font-mono text-xs font-medium text-slate">{eyebrowLabel}</span>
                <span className="h-3 w-px bg-hairline-strong" aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums text-muted">
                  Stage {currentStage.code} / 0{TOTAL_DOCUMENTARY_STAGES}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-3">
                <span className="hidden items-center gap-1.5 font-mono text-xs tabular-nums text-slate sm:inline-flex">
                  <Compass className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
                  <span>
                    FOV {(focusedHotspot?.focusCamera.fov ?? currentStage.camera.fov)}° ·{' '}
                    {isDusk ? 'Arctic dusk' : 'Daylight'}
                    {hasVideoLayer ? ' · Synced video' : ''}
                  </span>
                </span>

                <button
                  type="button"
                  aria-pressed={forceBlueprint}
                  onClick={() => setForceBlueprint((prev) => !prev)}
                  className={cn(
                    'inline-flex min-h-[38px] items-center gap-2 rounded-[var(--radius-xs)] border px-3 font-mono text-xs transition-[background-color,border-color,color] cursor-pointer backdrop-blur-xs',
                    forceBlueprint
                      ? 'border-sky bg-sky text-white'
                      : 'border-hairline-strong bg-canvas/75 text-slate hover:border-sky',
                  )}
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{forceBlueprint ? 'Blueprint X-Ray on' : 'Blueprint overlay'}</span>
                </button>
              </div>
            </div>

            {/* Stage 07 Interactive Structural Hotspots Bar (appears when house completes) */}
            {activeIndex === TOTAL_DOCUMENTARY_STAGES - 1 && (
              <div className="pointer-events-auto my-auto flex flex-col items-end gap-2 self-end">
                <span className="font-mono text-[11px] text-slate">Inspect structure</span>
                <div className="flex flex-col gap-1.5">
                  {STAGE_07_HOTSPOTS.map((spot) => {
                    const isFocused = focusedHotspot?.id === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() =>
                          setFocusedHotspot((prev) => (prev?.id === spot.id ? null : spot))
                        }
                        className={cn(
                          'inline-flex min-h-[36px] items-center gap-2 rounded-[var(--radius-xs)] border px-3 text-xs font-medium backdrop-blur-xs transition-[background-color,border-color,color] cursor-pointer',
                          isFocused
                            ? 'border-sky bg-sky text-white'
                            : 'border-hairline bg-elevated/85 text-charcoal hover:border-sky',
                        )}
                      >
                        <Crosshair className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{spot.label}</span>
                      </button>
                    );
                  })}
                </div>
                {focusedHotspot && (
                  <div className="mt-1 max-w-xs rounded-[var(--radius-xs)] border border-hairline bg-elevated/92 p-3 text-xs leading-relaxed text-graphite backdrop-blur-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-charcoal">{focusedHotspot.label}</span>
                      <button
                        type="button"
                        aria-label="Reset camera view"
                        onClick={() => setFocusedHotspot(null)}
                        className="text-muted hover:text-charcoal cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-1">{focusedHotspot.specification}</p>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col gap-5">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div
                  ref={overlayTextRef}
                  className="max-w-xl rounded-[var(--radius-xs)] border border-hairline/75 bg-canvas/80 p-5 backdrop-blur-md"
                >
                  <p className="font-mono text-xs font-medium text-sky">
                    Stage {currentStage.code} · {currentStage.discipline}
                  </p>
                  <h2 className="mt-1.5 font-display text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-charcoal text-balance">
                    {currentStage.title}
                  </h2>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-graphite sm:text-base">
                    {currentStage.narrative}
                  </p>
                  <p className="mt-2.5 font-mono text-xs text-muted">
                    {currentStage.fieldDetails.join(' · ')}
                  </p>
                </div>

                {activeIndex === TOTAL_DOCUMENTARY_STAGES - 1 && (
                  <div className="pointer-events-auto">
                    <ButtonLink to="/contact" variant="cta" size="lg">
                      <span>Commission your build</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                )}
              </div>

              <div className="pointer-events-auto flex flex-col gap-2">
                <div className="h-[2px] w-full overflow-hidden bg-surface">
                  <div
                    ref={progressBarFillRef}
                    style={{ transform: 'scaleX(0)' }}
                    className="h-full w-full origin-left bg-sky will-change-transform"
                  />
                </div>

                <div
                  role="tablist"
                  aria-label="Construction stages"
                  className="grid grid-cols-7 gap-2 pt-1"
                >
                  {DOCUMENTARY_STAGES.map((stage) => {
                    const isActive = stage.index === activeIndex;
                    const isPast = stage.index < activeIndex;
                    return (
                      <button
                        key={stage.code}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleStageSelect(stage.index)}
                        className="group flex min-h-[38px] items-center gap-2 text-left transition-colors cursor-pointer"
                      >
                        <span
                          className={cn(
                            'font-mono text-xs font-medium tabular-nums transition-colors',
                            isActive
                              ? 'text-sky'
                              : isPast
                                ? 'text-slate'
                                : 'text-muted group-hover:text-charcoal',
                          )}
                        >
                          {stage.code}
                        </span>
                        <span
                          className={cn(
                            'hidden truncate text-xs transition-colors lg:inline',
                            isActive
                              ? 'font-medium text-charcoal'
                              : 'text-muted group-hover:text-charcoal',
                          )}
                        >
                          {stage.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      ) : (
        /* FULL-BLEED LIGHTWEIGHT MOBILE & REDUCED-MOTION FALLBACK */
        <div key="fallback-story-host" className="relative min-h-[84svh] w-full overflow-hidden bg-canvas">
          <div className="absolute inset-0 z-0 h-full w-full">
            {mobileEnable3D ? (
              <Suspense fallback={null}>
                <DocumentaryViewport3D
                  progressRef={progressRef}
                  focusedHotspot={focusedHotspot}
                  forceBlueprint={forceBlueprint}
                  reducedMotion={prefersReducedMotion}
                  onBindInvalidate={handleBindInvalidate}
                  onSceneReady={() => setSceneReady(true)}
                />
              </Suspense>
            ) : (
              <ImageSequenceCanvas
                stage={currentStage}
                localProgress={0.88}
                globalProgress={(activeIndex + 1) / TOTAL_DOCUMENTARY_STAGES}
                className="block h-full w-full"
              />
            )}
          </div>

          <div className="relative z-10 flex min-h-[84svh] flex-col justify-between px-[var(--gutter-x)] pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs font-medium tabular-nums text-slate">
                {eyebrowLabel} · {currentStage.code}/0{TOTAL_DOCUMENTARY_STAGES}
              </span>

              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setMobileEnable3D((prev) => !prev)}
                  className="inline-flex min-h-[40px] items-center rounded-[var(--radius-xs)] border border-hairline-strong bg-canvas/85 px-3 font-mono text-xs text-slate backdrop-blur-xs"
                >
                  {mobileEnable3D ? 'Lightweight sequence' : 'Interactive 3D'}
                </button>
              )}
            </div>

            <div className="mt-auto flex flex-col gap-4 pt-36">
              <div>
                <p className="font-mono text-xs font-medium text-sky">
                  Stage {currentStage.code} · {currentStage.discipline}
                </p>
                <h2 className="mt-1 text-2xl font-medium leading-tight text-charcoal sm:text-3xl">
                  {currentStage.title}
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-graphite">
                  {currentStage.narrative}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => handleStageSelect(activeIndex - 1)}
                    aria-label="Previous construction stage"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-xs)] border border-hairline-strong bg-canvas/85 text-slate disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex === TOTAL_DOCUMENTARY_STAGES - 1}
                    onClick={() => handleStageSelect(activeIndex + 1)}
                    aria-label="Next construction stage"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-xs)] border border-hairline-strong bg-canvas/85 text-slate disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-1 items-center justify-end gap-1">
                  {DOCUMENTARY_STAGES.map((stage) => (
                    <button
                      key={stage.code}
                      type="button"
                      onClick={() => handleStageSelect(stage.index)}
                      className={cn(
                        'min-h-[38px] min-w-[34px] rounded-[var(--radius-xs)] border font-mono text-xs font-medium tabular-nums',
                        stage.index === activeIndex
                          ? 'border-sky bg-sky text-white'
                          : 'border-hairline bg-canvas/80 text-slate',
                      )}
                    >
                      {stage.code}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
