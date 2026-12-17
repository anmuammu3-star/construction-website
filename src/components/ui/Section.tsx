import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  surface?: 'canvas' | 'offwhite' | 'stone';
  spacing?: 'none' | 'sm' | 'md' | 'lg';
  bordered?: boolean;
}

const SURFACE_CLASSES: Record<NonNullable<SectionProps['surface']>, string> = {
  canvas: 'bg-canvas',
  offwhite: 'bg-elevated',
  stone: 'bg-surface',
};

const SPACING_CLASSES: Record<NonNullable<SectionProps['spacing']>, string> = {
  none: 'py-0',
  sm: 'py-[var(--section-space-sm)]',
  md: 'py-[var(--section-space-md)]',
  lg: 'py-[var(--section-space-lg)]',
};

/**
 * Architectural section wrapper enforcing consistent vertical rhythm and light-mode surfaces.
 */
export function Section({
  children,
  surface = 'canvas',
  spacing = 'md',
  bordered = false,
  className,
  ...rest
}: SectionProps) {
  return (
    <section
      className={cn(
        'relative w-full',
        SURFACE_CLASSES[surface],
        SPACING_CLASSES[spacing],
        bordered && 'border-t border-hairline',
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  );
}
