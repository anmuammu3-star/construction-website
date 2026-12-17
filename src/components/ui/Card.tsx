import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  surface?: 'canvas' | 'offwhite';
  interactive?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

const PADDING_CLASSES: Record<NonNullable<CardProps['padding']>, string> = {
  sm: 'p-5',
  md: 'p-6 sm:p-7',
  lg: 'p-7 sm:p-9',
};

/**
 * Architectural editorial card with hairline borders and composited micro-lift hover.
 */
export function Card({
  children,
  surface = 'canvas',
  interactive = false,
  padding = 'md',
  className,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-sm)] border border-hairline transition-[transform,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-architectural)]',
        surface === 'offwhite' ? 'bg-canvas' : 'bg-elevated',
        interactive &&
          'hover:-translate-y-[2px] hover:border-[var(--color-accent-border)] hover:shadow-[var(--shadow-card)]',
        PADDING_CLASSES[padding],
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
