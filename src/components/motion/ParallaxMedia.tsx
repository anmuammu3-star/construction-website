import { useRef, type ReactNode } from 'react';
import { useScrollTrigger } from '@/hooks/useScrollTrigger';
import { createParallaxTween } from '@/lib/animations/primitives';
import { cn } from '@/lib/utils/cn';

export interface ParallaxMediaProps {
  children: ReactNode;
  range?: number;
  className?: string;
}

/**
 * Scroll-reversible vertical parallax container that bounds overflow cleanly.
 */
export function ParallaxMedia({ children, range = 8, className }: ParallaxMediaProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useScrollTrigger(
    outerRef,
    () => {
      if (!outerRef.current || !innerRef.current) return;
      createParallaxTween(outerRef.current, innerRef.current, range);
    },
    [range],
  );

  return (
    <div ref={outerRef} className={cn('overflow-hidden', className)}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
