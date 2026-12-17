import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/lib/utils/cn';

export type ButtonVariant = 'primary' | 'cta' | 'secondary' | 'ghost';
export type ButtonSize = 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

export type ButtonProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement>;
export type ButtonLinkProps = SharedProps & LinkProps;

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2.5 touch-manipulation font-medium tracking-[-0.01em] rounded-[var(--radius-xs)] transition-[transform,background-color,border-color,color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-architectural)] cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-50 active:translate-y-[1px]';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-slate text-white border border-slate hover:bg-slate-hover hover:border-slate-hover hover:-translate-y-[1px] shadow-[var(--shadow-subtle)]',
  cta:
    'bg-cta text-cta-ink font-semibold border border-cta hover:bg-cta-hover hover:border-cta-hover hover:-translate-y-[1px] shadow-[var(--shadow-subtle)]',
  secondary:
    'bg-elevated text-slate border border-hairline-strong hover:border-sky hover:text-sky hover:-translate-y-[1px]',
  ghost:
    'bg-transparent text-charcoal border border-transparent hover:bg-surface/60 hover:text-slate',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-7 py-3 text-sm',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)}
      {...rest}
    >
      {children}
    </Link>
  );
}
