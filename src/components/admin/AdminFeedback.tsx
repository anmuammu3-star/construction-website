import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Inbox, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui';

export function AdminLoadingState({ label = 'Loading records from PostgreSQL...' }: { label?: string }) {
  return (
    <Card surface="canvas" padding="lg" className="flex items-center gap-3">
      <Loader2 className="h-4 w-4 animate-spin text-slate" aria-hidden="true" />
      <span className="font-mono text-xs text-muted">{label}</span>
    </Card>
  );
}

export function AdminEmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <Card surface="canvas" padding="lg" className="text-center">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-slate">
        <Inbox className="h-4 w-4" aria-hidden="true" />
      </div>
      <p className="mt-4 text-base font-semibold text-charcoal">{title}</p>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-graphite">{description}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </Card>
  );
}

export function AdminAlert({
  kind,
  message,
  onDismiss,
}: {
  kind: 'success' | 'error';
  message: string;
  onDismiss?: () => void;
}) {
  const isSuccess = kind === 'success';
  const Icon = isSuccess ? CheckCircle2 : AlertCircle;

  return (
    <div
      role={isSuccess ? 'status' : 'alert'}
      className={
        isSuccess
          ? 'flex items-center justify-between gap-3 rounded-[var(--radius-xs)] border border-[var(--color-status-success)] bg-[var(--color-status-success-bg)] px-4 py-3 text-sm text-[var(--color-status-success)]'
          : 'flex items-center justify-between gap-3 rounded-[var(--radius-xs)] border border-[var(--color-status-error)] bg-[var(--color-status-error-bg)] px-4 py-3 text-sm text-[var(--color-status-error)]'
      }
    >
      <div className="flex items-center gap-2.5">
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="font-mono text-xs underline cursor-pointer"
        >
          Dismiss
        </button>
      )}
    </div>
  );
}
