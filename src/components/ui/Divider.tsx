import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  tone?: 'hairline' | 'strong';
}

/**
 * Clean architectural rule separating editorial bands.
 */
export function Divider({ tone = 'hairline', className, ...rest }: DividerProps) {
  return (
    <hr
      className={cn(
        'w-full border-0 border-t',
        tone === 'strong' ? 'border-hairline-strong' : 'border-hairline',
        className,
      )}
      {...rest}
    />
  );
}
