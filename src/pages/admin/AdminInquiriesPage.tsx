import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import {
  AdminAlert,
  AdminEmptyState,
  AdminLoadingState,
} from '@/components/admin/AdminFeedback';
import { Badge, Button, Card, Textarea } from '@/components/ui';
import {
  deleteInquiry,
  listAllInquiries,
  updateInquiry,
  type InquiryRow,
} from '@/features/cms/cmsService';
import type { InquiryStatus } from '@/lib/supabase/types';
import { cn } from '@/lib/utils/cn';

const STATUS_FILTERS: readonly ('all' | InquiryStatus)[] = ['all', 'new', 'in_review', 'archived'];

export function AdminInquiriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = (searchParams.get('status') as 'all' | InquiryStatus) || 'all';
  const filter: 'all' | InquiryStatus = STATUS_FILTERS.includes(initialFilter)
    ? initialFilter
    : 'all';

  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [statusDraft, setStatusDraft] = useState<Record<string, InquiryStatus>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<InquiryRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; message: string } | null>(
    null,
  );

  const loadInquiries = async (): Promise<void> => {
    setLoading(true);
    try {
      const rows = await listAllInquiries();
      setInquiries(rows);
      const nextNotes: Record<string, string> = {};
      const nextStatus: Record<string, InquiryStatus> = {};
      for (const row of rows) {
        nextNotes[row.id] = row.admin_notes ?? '';
        nextStatus[row.id] = row.status;
      }
      setNotesDraft(nextNotes);
      setStatusDraft(nextStatus);
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadInquiries();
  }, []);

  const handleSave = async (row: InquiryRow): Promise<void> => {
    setSavingId(row.id);
    setFeedback(null);
    try {
      await updateInquiry(
        row.id,
        statusDraft[row.id] ?? row.status,
        notesDraft[row.id]?.trim() || null,
      );
      setFeedback({ kind: 'success', message: `Updated enquiry from ${row.full_name}.` });
      await loadInquiries();
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setSavingId(null);
    }
  };

  const confirmDelete = async (): Promise<void> => {
    if (!pendingDelete) return;
    setDeleting(true);
    setFeedback(null);
    try {
      await deleteInquiry(pendingDelete.id);
      setFeedback({ kind: 'success', message: `Removed enquiry from ${pendingDelete.full_name}.` });
      setPendingDelete(null);
      await loadInquiries();
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setDeleting(false);
    }
  };

  const visible =
    filter === 'all' ? inquiries : inquiries.filter((item) => item.status === filter);

  return (
    <AdminLayout
      title="Enquiry Management"
      subtitle="Review real project briefs submitted via /contact. Never displays fabricated enquiries."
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
            {f.replace('_', ' ')}
          </button>
        ))}
      </div>

      {loading ? (
        <AdminLoadingState />
      ) : visible.length === 0 ? (
        <AdminEmptyState
          title="No matching enquiries"
          description="Submitted customer project briefs from the Contact page will appear here."
        />
      ) : (
        <div className="flex flex-col gap-5">
          {visible.map((row) => (
            <Card key={row.id} surface="canvas" padding="lg">
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={row.status === 'new' ? 'slate' : 'neutral'}>
                      {row.status}
                    </Badge>
                    <span className="font-mono text-xs text-muted">
                      {new Date(row.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-semibold text-charcoal">{row.full_name}</h2>
                  <p className="text-xs text-slate">
                    {row.email}
                    {row.organization ? ` · ${row.organization}` : ''}
                    {row.location ? ` · ${row.location}` : ''}
                  </p>
                  <p className="mt-2 font-mono text-xs text-muted">Scope: {row.project_scope}</p>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-graphite">
                    {row.message}
                  </p>
                </div>

                <div className="flex flex-col gap-3 border-t border-hairline pt-4 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`status-${row.id}`}
                      className="font-mono text-[11px] uppercase text-muted"
                    >
                      Workflow Status
                    </label>
                    <select
                      id={`status-${row.id}`}
                      value={statusDraft[row.id] ?? row.status}
                      onChange={(e) =>
                        setStatusDraft((p) => ({
                          ...p,
                          [row.id]: e.target.value as InquiryStatus,
                        }))
                      }
                      className="min-h-[42px] rounded-[var(--radius-xs)] border border-hairline-strong bg-canvas px-3 text-sm text-charcoal"
                    >
                      <option value="new">New</option>
                      <option value="in_review">In Review</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>

                  <Textarea
                    label="Internal Admin Notes"
                    rows={3}
                    value={notesDraft[row.id] ?? ''}
                    onChange={(e) =>
                      setNotesDraft((p) => ({ ...p, [row.id]: e.target.value }))
                    }
                    placeholder="Record follow-up notes..."
                  />

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <Button
                      variant="primary"
                      size="md"
                      disabled={savingId === row.id}
                      onClick={() => void handleSave(row)}
                    >
                      {savingId === row.id ? 'Saving...' : 'Save Status'}
                    </Button>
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
              </div>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete enquiry?"
        description={
          pendingDelete ? `Permanently delete enquiry from ${pendingDelete.full_name}?` : ''
        }
        busy={deleting}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => void confirmDelete()}
      />
    </AdminLayout>
  );
}
