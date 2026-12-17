import { cn } from '@/lib/utils/cn';

export interface DocumentaryLoaderProps {
  visible: boolean;
  progressPercent: number;
  label?: string;
}

/**
 * Architectural preloader overlay displayed while the 3D documentary stage initializes.
 */
export function DocumentaryLoader({
  visible,
  progressPercent,
  label = 'Initializing 3D architectural stage…',
}: DocumentaryLoaderProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'bg-drafting-grid absolute inset-0 z-30 flex flex-col items-center justify-center bg-canvas/95 p-6 backdrop-blur-xs transition-opacity duration-[var(--duration-base)]',
      )}
    >
      <div className="w-full max-w-xs rounded-[var(--radius-sm)] border border-hairline bg-elevated p-5 shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-slate">
          <span>Sakric 3D Stage</span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
        <div className="mt-3 h-1 w-full overflow-hidden bg-surface">
          <div
            className="h-full bg-sky transition-[width] duration-200"
            style={{ width: `${Math.min(100, Math.max(8, progressPercent))}%` }}
          />
        </div>
        <p className="mt-3 font-mono text-[11px] text-muted">{label}</p>
      </div>
    </div>
  );
}
