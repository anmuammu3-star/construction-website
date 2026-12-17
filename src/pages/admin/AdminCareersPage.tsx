import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExternalLink, Trash2 } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import {
  AdminAlert,
  AdminEmptyState,
  AdminLoadingState,
} from '@/components/admin/AdminFeedback';
import { Badge, Card } from '@/components/ui';
import {
  deleteCareerApplication,
  listAllCareerApplications,
  updateCareerApplicationStatus,
  type CareerApplicationRow,
} from '@/features/cms/cmsService';
import type { ApplicationStatus } from '@/lib/supabase/types';
import { cn } from '@/lib/utils/cn';

const STATUS_FILTERS: readonly ('all' | ApplicationStatus)[] = [
  'all',
  'new',
  'shortlisted',
  'archived',
];

export function AdminCareersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = (searchParams.get('status') as 'all' | ApplicationStatus) || 'all';
  const filter: 'all' | ApplicationStatus = STATUS_FILTERS.includes(initialFilter)
    ? initialFilter
    : 'all';

  const [applications, setApplications] = useState<CareerApplicationRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingDelete, setPendingDelete] = useState<CareerApplicationRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; message: string } | null>(
    null,
  );

  const loadApplications = async (): Promise<void> => {
    setLoading(true);
    try {
      setApplications(await listAllCareerApplications());
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadApplications();
  }, []);

  const handleStatusChange = async (
    row: CareerApplicationRow,
    status: ApplicationStatus,
  ): Promise<void> => {
    setFeedback(null);
    try {
      await updateCareerApplicationStatus(row.id, status);
      setFeedback({
        kind: 'success',
        message: `Updated ${row.applicant_name} to "${status}".`,
      });
      await loadApplications();
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    }
  };

  const confirmDelete = async (): Promise<void> => {
    if (!pendingDelete) return;
    setDeleting(true);
    setFeedback(null);
    try {
      await deleteCareerApplication(pendingDelete.id);
      setFeedback({
        kind: 'success',
        message: `Deleted application from ${pendingDelete.applicant_name}.`,
      });
      setPendingDelete(null);
      await loadApplications();
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setDeleting(false);
    }
  };

  const visible =
    filter === 'all' ? applications : applications.filter((a) => a.status === filter);

  return (
    <AdminLayout
      title="Career Applications"
      subtitle="Review and shortlist candidates submitted via /careers."
    >
      {feedback && (
        <div className="mb-6">
          <AdminAlert
            kind={feedback.kind}
            message={feedback.message}
            onDismiss={() => setFeedback(null)}
          />
        </div>
      )}

      <div className="mb-6 flex flex-wrap gap-2">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setSearchParams(f === 'all' ? {} : { status: f })}
            className={cn(
              'min-h-[38px] rounded-[var(--radius-xs)] border px-3.5 font-mono text-xs uppercase cursor-pointer',
              filter === f
                ? 'border-slate bg-slate text-white'
                : 'border-hairline bg-canvas text-graphite hover:border-slate',
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <AdminLoadingState />
      ) : visible.length === 0 ? (
        <AdminEmptyState
          title="No career applications yet"
          description="Candidate applications submitted on the Careers page will appear here."
        />
      ) : (
        <div className="flex flex-col gap-5">
          {visible.map((row) => (
            <Card key={row.id} surface="canvas" padding="lg">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={row.status === 'shortlisted' ? 'slate' : 'neutral'}>
                      {row.status}
                    </Badge>
                    <span className="font-mono text-xs text-slate">{row.role_title}</span>
                    <span className="font-mono text-xs text-muted">
                      {new Date(row.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-semibold text-charcoal">{row.applicant_name}</h2>
                  <p className="text-xs text-muted">
                    {row.applicant_email}
                    {row.phone ? ` · ${row.phone}` : ''}
                  </p>
                  <p className="mt-3 max-w-2xl whitespace-pre-wrap text-sm leading-relaxed text-graphite">
                    {row.cover_note}
                  </p>
                  {row.portfolio_url && (
                    <a
                      href={row.portfolio_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-slate hover:underline"
                    >
                      <span>View Portfolio / CV</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label={`Status for ${row.applicant_name}`}
                    value={row.status}
                    onChange={(e) =>
                      void handleStatusChange(row, e.target.value as ApplicationStatus)
                    }
                    className="min-h-[38px] rounded-[var(--radius-xs)] border border-hairline-strong bg-canvas px-3 text-xs font-medium text-charcoal"
                  >
                    <option value="new">New</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="archived">Archived</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => setPendingDelete(row)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-xs)] border border-hairline px-3 text-xs font-medium text-[var(--color-status-error)] hover:border-[var(--color-status-error)] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete application?"
        description={
          pendingDelete
            ? `Permanently delete application from ${pendingDelete.applicant_name}?`
            : ''
        }
        busy={deleting}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => void confirmDelete()}
      />
    </AdminLayout>
  );
}
