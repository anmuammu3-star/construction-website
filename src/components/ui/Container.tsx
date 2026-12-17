import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  size?: 'default' | 'narrow' | 'wide';
}

const SIZE_CLASSES: Record<NonNullable<ContainerProps['size']>, string> = {
  narrow: 'max-w-[1040px]',
  default: 'max-w-[1440px]',
  wide: 'max-w-[1600px]',
};

/**
 * Enforces aligned left and right architectural page margins across breakpoints.
 */
export function Container({
  children,
  size = 'default',
  className,
  ...rest
}: ContainerProps) {
  return (
    <div
      className={cn('mx-auto w-full px-[var(--gutter-x)]', SIZE_CLASSES[size], className)}
      {...rest}
    >
      {children}
    </div>
  );
}
