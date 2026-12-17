import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  as?: 'p' | 'span' | 'div';
  variant?: 'lead' | 'body' | 'muted' | 'mono';
  children: ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<TextProps['variant']>, string> = {
  lead: 'text-[clamp(1.0625rem,1.35vw,1.25rem)] leading-[1.6] text-graphite',
  body: 'text-base leading-[1.65] text-graphite',
  muted: 'text-[15px] leading-[1.6] text-muted',
  mono: 'font-mono text-[13px] leading-[1.5] tracking-[0.03em] text-muted',
};

/**
 * Editorial body typography primitive calibrated for legibility on white and off-white grounds.
 */
export function Text({
  as: Tag = 'p',
  variant = 'body',
  children,
  className,
  ...rest
}: TextProps) {
  return (
    <Tag className={cn(VARIANT_CLASSES[variant], className)} {...rest}>
      {children}
    </Tag>
  );
}
