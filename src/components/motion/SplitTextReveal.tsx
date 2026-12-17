import { useRef, type ElementType } from 'react';
import { useScrollTrigger } from '@/hooks/useScrollTrigger';
import { createSplitTextReveal } from '@/lib/animations/primitives';
import { cn } from '@/lib/utils/cn';

export interface SplitTextRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  immediate?: boolean;
  reversible?: boolean;
  delay?: number;
  stagger?: number;
}

/**
 * Accessible word-mask split text reveal.
 * Renders full accessible text via aria-label while animating visual word masks cleanly.
 */
export function SplitTextReveal({
  text,
  as: Tag = 'h2',
  className,
  immediate = false,
  reversible = true,
  delay = 0,
  stagger = 0.032,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const words = text.split(' ');

  useScrollTrigger(
    containerRef,
    () => {
      if (!containerRef.current) return;
      const units = containerRef.current.querySelectorAll('[data-split-unit]');
      if (!units.length) return;

      createSplitTextReveal(units, {
        trigger: containerRef.current,
        immediate,
        reversible,
        delay,
        stagger,
      });
    },
    [text, immediate, reversible, delay, stagger],
  );

  return (
    <Tag ref={containerRef} aria-label={text} className={cn(className)}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom"
        >
          <span data-split-unit className="inline-block will-change-transform">
            {word}
          </span>
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}
