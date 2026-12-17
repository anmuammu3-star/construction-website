import { useRef, type ReactNode } from 'react';
import { useScrollTrigger } from '@/hooks/useScrollTrigger';
import { gsap } from '@/lib/animations/gsap';
import { cn } from '@/lib/utils/cn';

export interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Lightweight architectural reveal wrapper powered by GSAP + ScrollTrigger.
 * Falls back cleanly to visible static layout under prefers-reduced-motion.
 */
export function RevealBlock({
  children,
  delay = 0,
  yOffset = 20,
  className,
}: RevealBlockProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useScrollTrigger(
    containerRef,
    () => {
      if (!containerRef.current) return;

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: yOffset },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 88%',
            once: true,
          },
        },
      );
    },
    [delay, yOffset],
  );

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}
