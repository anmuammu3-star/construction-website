import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';
export type HeadingScale = 'display' | 'title' | 'section' | 'card' | 'eyebrow';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  scale?: HeadingScale;
  children: ReactNode;
}

const SCALE_CLASSES: Record<HeadingScale, string> = {
  display:
    'font-display text-[clamp(2.65rem,5.6vw,5rem)] font-medium leading-[1.0] tracking-[-0.035em] text-charcoal text-balance',
  title:
    'font-display text-[clamp(1.95rem,3.6vw,3.15rem)] font-medium leading-[1.06] tracking-[-0.03em] text-charcoal text-balance',
  section:
    'font-display text-[clamp(1.5rem,2.4vw,2.15rem)] font-medium leading-[1.14] tracking-[-0.025em] text-charcoal text-balance',
  card: 'font-display text-xl font-medium leading-[1.24] tracking-[-0.02em] text-charcoal',
  eyebrow: 'font-mono text-xs font-medium tracking-[0.04em] text-sky',
};

/**
 * Semantic architectural heading with balanced wrapping and restrained weight hierarchy.
 */
export function Heading({
  as: Tag = 'h2',
  scale = 'section',
  children,
  className,
  ...rest
}: HeadingProps) {
  return (
    <Tag className={cn(SCALE_CLASSES[scale], className)} {...rest}>
      {children}
    </Tag>
  );
}
