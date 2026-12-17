import { useRef, useState } from 'react';
import { useScrollTrigger } from '@/hooks/useScrollTrigger';
import { createCounterTween } from '@/lib/animations/primitives';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils/cn';

export interface AnimatedMetricProps {
  value: number;
  padZero?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

/**
 * Scroll-reversible animated numeric readout using tabular figures.
 */
export function AnimatedMetric({
  value,
  padZero = 0,
  suffix = '',
  prefix = '',
  className,
}: AnimatedMetricProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(prefersReducedMotion ? value : 0);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useScrollTrigger(
    elRef,
    () => {
      if (!elRef.current) return;
      const startFrom = value > 1000 ? Math.max(0, value - 25) : 0;
      createCounterTween(elRef.current, startFrom, value, (val) => {
        setDisplayValue(Math.round(val));
      });
    },
    [value],
  );

  const renderedNumber = prefersReducedMotion ? value : displayValue;
  const formatted =
    padZero > 0 ? String(renderedNumber).padStart(padZero, '0') : String(renderedNumber);

  return (
    <span ref={elRef} className={cn('tabular-nums', className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
