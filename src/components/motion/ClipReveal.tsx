import { useRef, type ReactNode } from 'react';
import { useScrollTrigger } from '@/hooks/useScrollTrigger';
import { createClipReveal, type ClipDirection } from '@/lib/animations/primitives';
import { cn } from '@/lib/utils/cn';

export interface ClipRevealProps {
  children: ReactNode;
  direction?: ClipDirection;
  scaleFrom?: number;
  delay?: number;
  reversible?: boolean;
  className?: string;
}

/**
 * Architectural clip-path reveal paired with subtle inner media scale transition.
 */
export function ClipReveal({
  children,
  direction = 'up',
  scaleFrom = 1.07,
  delay = 0,
  reversible = true,
  className,
}: ClipRevealProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useScrollTrigger(
    wrapperRef,
    () => {
      if (!wrapperRef.current) return;
      createClipReveal(wrapperRef.current, innerRef.current, {
        direction,
        scaleFrom,
        delay,
        reversible,
      });
    },
    [direction, scaleFrom, delay, reversible],
  );

  return (
    <div ref={wrapperRef} className={cn('overflow-hidden', className)}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
