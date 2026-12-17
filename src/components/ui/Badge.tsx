import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'neutral' | 'slate' | 'outline';
  children: ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<BadgeProps['variant']>, string> = {
  neutral: 'bg-surface text-graphite border-hairline',
  slate: 'bg-slate-tint text-slate border-[var(--color-accent-border)]',
  outline: 'bg-transparent text-muted border-hairline-strong',
};

/**
 * Calm technical label for stage codes and verification status.
 */
export function Badge({
  variant = 'neutral',
  children,
  className,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.03em]',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
