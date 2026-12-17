import { useRef, type ReactNode } from 'react';
import { useScrollTrigger } from '@/hooks/useScrollTrigger';
import { createStaggerReveal } from '@/lib/animations/primitives';
import { cn } from '@/lib/utils/cn';

export interface StaggerGridProps {
  children: ReactNode;
  reversible?: boolean;
  className?: string;
}

/**
 * Coordinates staggered entrance across direct `.stagger-item` or `[data-stagger-item]` children.
 */
export function StaggerGrid({ children, reversible = true, className }: StaggerGridProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useScrollTrigger(
    gridRef,
    () => {
      if (!gridRef.current) return;
      const items = gridRef.current.querySelectorAll('[data-stagger-item]');
      if (!items.length) return;
      createStaggerReveal(gridRef.current, items, reversible);
    },
    [reversible],
  );

  return (
    <div ref={gridRef} className={cn(className)}>
      {children}
    </div>
  );
}
