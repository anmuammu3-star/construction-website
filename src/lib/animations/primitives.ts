import { ensureGsapRegistered, gsap, ScrollTrigger } from './gsap';

export type ClipDirection = 'up' | 'down' | 'left' | 'right' | 'center';

const CLIP_FROM_MAP: Record<ClipDirection, string> = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
  center: 'inset(12% 12% 12% 12%)',
};

export interface ClipRevealOptions {
  direction?: ClipDirection;
  duration?: number;
  delay?: number;
  scaleFrom?: number;
  reversible?: boolean;
}

/**
 * Animates an outer element's clip-path while optionally scaling an inner media child,
 * keeping transforms decoupled so there are zero conflicting transform properties.
 */
export function createClipReveal(
  wrapper: HTMLElement,
  innerMedia?: HTMLElement | null,
  options: ClipRevealOptions = {},
): gsap.core.Timeline {
  ensureGsapRegistered();
  const {
    direction = 'up',
    duration = 0.9,
    delay = 0,
    scaleFrom = 1.07,
    reversible = true,
  } = options;

  const tl = gsap.timeline({
    delay,
    scrollTrigger: {
      trigger: wrapper,
      start: 'top 86%',
      toggleActions: reversible ? 'play none none reverse' : 'play none none none',
    },
  });

  tl.fromTo(
    wrapper,
    { clipPath: CLIP_FROM_MAP[direction], opacity: 0.92 },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      duration,
      ease: 'power3.inOut',
      clearProps: 'clipPath,opacity',
    },
  );

  if (innerMedia) {
    tl.fromTo(
      innerMedia,
      { scale: scaleFrom },
      {
        scale: 1,
        duration: duration * 1.15,
        ease: 'power3.out',
        clearProps: 'transform',
      },
      0,
    );
  }

  return tl;
}

export interface SplitTextRevealOptions {
  trigger?: HTMLElement | null;
  delay?: number;
  stagger?: number;
  duration?: number;
  reversible?: boolean;
  immediate?: boolean;
}

/**
 * Animates masked word/line spans (`[data-split-unit]`) upward out of overflow-hidden masks.
 */
export function createSplitTextReveal(
  units: HTMLElement[] | NodeListOf<Element>,
  options: SplitTextRevealOptions = {},
): gsap.core.Tween {
  ensureGsapRegistered();
  const {
    trigger,
    delay = 0,
    stagger = 0.032,
    duration = 0.72,
    reversible = true,
    immediate = false,
  } = options;

  return gsap.fromTo(
    units,
    { yPercent: 110, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration,
      delay,
      stagger,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      ...(immediate
        ? {}
        : {
            scrollTrigger: {
              trigger: trigger ?? (units[0] as HTMLElement | undefined),
              start: 'top 88%',
              toggleActions: reversible ? 'play none none reverse' : 'play none none none',
            },
          }),
    },
  );
}

/**
 * Scrubbed scroll-triggered vertical parallax on an inner element inside an overflow-hidden frame.
 */
export function createParallaxTween(
  triggerEl: HTMLElement,
  targetEl: HTMLElement,
  yPercentRange = 10,
): gsap.core.Tween {
  ensureGsapRegistered();
  return gsap.fromTo(
    targetEl,
    { yPercent: -yPercentRange },
    {
      yPercent: yPercentRange,
      ease: 'none',
      scrollTrigger: {
        trigger: triggerEl,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    },
  );
}

/**
 * Coordinated staggered reveal for grid/list card children (`[data-stagger-item]`).
 */
export function createStaggerReveal(
  container: HTMLElement,
  items: HTMLElement[] | NodeListOf<Element>,
  reversible = true,
): gsap.core.Tween {
  ensureGsapRegistered();
  return gsap.fromTo(
    items,
    { y: 26, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.68,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: container,
        start: 'top 86%',
        toggleActions: reversible ? 'play none none reverse' : 'play none none none',
      },
    },
  );
}

/**
 * Scroll-reversible numeric counter tween.
 */
export function createCounterTween(
  triggerEl: HTMLElement,
  fromValue: number,
  toValue: number,
  onUpdateValue: (val: number) => void,
  duration = 1.15,
): gsap.core.Tween {
  ensureGsapRegistered();
  const proxy = { value: fromValue };

  return gsap.to(proxy, {
    value: toValue,
    duration,
    ease: 'power2.out',
    onUpdate: () => onUpdateValue(proxy.value),
    scrollTrigger: {
      trigger: triggerEl,
      start: 'top 88%',
      toggleActions: 'play none none reverse',
    },
  });
}

/**
 * Pinned horizontal portfolio scroll synchronized smoothly with vertical scroll progress.
 */
export function createHorizontalScroll(
  sectionEl: HTMLElement,
  trackEl: HTMLElement,
  onProgress?: (progress: number) => void,
): ScrollTrigger | undefined {
  ensureGsapRegistered();

  const getDistance = (): number => Math.max(0, trackEl.scrollWidth - sectionEl.clientWidth);

  const tween = gsap.to(trackEl, {
    x: () => -getDistance(),
    ease: 'none',
    scrollTrigger: {
      trigger: sectionEl,
      start: 'top top',
      end: () => `+=${Math.max(400, getDistance() * 1.15)}`,
      pin: true,
      scrub: 0.65,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        onProgress?.(self.progress);
      },
    },
  });

  return tween.scrollTrigger;
}
