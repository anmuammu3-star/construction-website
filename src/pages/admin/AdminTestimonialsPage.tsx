import { useEffect, useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import {
  AdminAlert,
  AdminEmptyState,
  AdminLoadingState,
} from '@/components/admin/AdminFeedback';
import { Badge, Button, Card, Input, Textarea } from '@/components/ui';
import {
  createTestimonial,
  deleteTestimonial,
  listAllTestimonials,
  updateTestimonial,
  type TestimonialRow,
} from '@/features/cms/cmsService';
import {
  validateTestimonialInput,
  type TestimonialInput,
} from '@/features/cms/validation';

const EMPTY_FORM: TestimonialInput = {
  authorName: '',
  authorRole: '',
  commissionType: '',
  quote: '',
  isVerified: false,
  isPublished: false,
};

export function AdminTestimonialsPage() {
  const [items, setItems] = useState<TestimonialRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<TestimonialInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof TestimonialInput, string>>>({});
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; message: string } | null>(
    null,
  );
  const [pendingDelete, setPendingDelete] = useState<TestimonialRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadTestimonials = async (): Promise<void> => {
    setLoading(true);
    try {
      setItems(await listAllTestimonials());
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadTestimonials();
  }, []);

  const resetForm = (): void => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const handleEdit = (row: TestimonialRow): void => {
    setEditingId(row.id);
    setForm({
      authorName: row.author_name,
      authorRole: row.author_role,
      commissionType: row.commission_type,
      quote: row.quote,
      isVerified: row.is_verified,
      isPublished: row.is_published,
    });
    setErrors({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setFeedback(null);

    const validationErrors = validateTestimonialInput(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    try {
      const payload = {
        author_name: form.authorName.trim(),
        author_role: form.authorRole.trim(),
        commission_type: form.commissionType.trim(),
        quote: form.quote.trim(),
        is_verified: form.isVerified,
        is_published: form.isPublished,
      };

      if (editingId) {
        await updateTestimonial(editingId, payload);
        setFeedback({ kind: 'success', message: 'Testimonial updated.' });
      } else {
        await createTestimonial(payload);
        setFeedback({ kind: 'success', message: 'Testimonial created.' });
      }

      resetForm();
      await loadTestimonials();
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async (): Promise<void> => {
    if (!pendingDelete) return;
    setDeleting(true);
    setFeedback(null);
    try {
      await deleteTestimonial(pendingDelete.id);
      if (editingId === pendingDelete.id) resetForm();
      setFeedback({ kind: 'success', message: 'Testimonial deleted.' });
      setPendingDelete(null);
      await loadTestimonials();
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout
      title="Testimonial Management"
      subtitle="Only testimonials marked both Verified and Published are exposed publicly via RLS."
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

      <div className="grid items-start gap-8 lg:grid-cols-12">
        <Card surface="canvas" padding="lg" className="lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-charcoal">
              {editingId ? 'Edit Testimonial' : 'Add Verified Testimonial'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="font-mono text-xs text-slate underline cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
            <Input
              label="Client / Architect Name"
              required
              value={form.authorName}
              onChange={(e) => setForm((p) => ({ ...p, authorName: e.target.value }))}
              error={errors.authorName}
            />
            <Input
              label="Role / Organization"
              required
              value={form.authorRole}
              onChange={(e) => setForm((p) => ({ ...p, authorRole: e.target.value }))}
              error={errors.authorRole}
            />
            <Input
              label="Commission Type"
              required
              value={form.commissionType}
              onChange={(e) => setForm((p) => ({ ...p, commissionType: e.target.value }))}
              error={errors.commissionType}
              placeholder="Private Architectural Residence"
            />
            <Textarea
              label="Client Quote"
              required
              rows={4}
              value={form.quote}
              onChange={(e) => setForm((p) => ({ ...p, quote: e.target.value }))}
              error={errors.quote}
            />

            <div className="flex flex-wrap gap-5 text-sm text-charcoal">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isVerified}
                  onChange={(e) => setForm((p) => ({ ...p, isVerified: e.target.checked }))}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Client Verified</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) => setForm((p) => ({ ...p, isPublished: e.target.checked }))}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Published</span>
              </label>
            </div>

            <Button type="submit" variant="primary" size="lg" disabled={saving}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? 'Saving...' : editingId ? 'Update Quote' : 'Save Testimonial'}</span>
            </Button>
          </form>
        </Card>

        <div className="flex flex-col gap-4 lg:col-span-7">
          {loading ? (
            <AdminLoadingState />
          ) : items.length === 0 ? (
            <AdminEmptyState
              title="No testimonials recorded yet"
              description="Add verified client or partner architect endorsements when signed attribution is available."
            />
          ) : (
            items.map((row) => (
              <Card key={row.id} surface="canvas" padding="md">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant={row.is_verified && row.is_published ? 'slate' : 'neutral'}>
                        {row.is_verified && row.is_published ? 'LIVE' : 'PENDING'}
                      </Badge>
                      <Badge variant="outline">{row.commission_type}</Badge>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-graphite">&ldquo;{row.quote}&rdquo;</p>
                    <p className="mt-2 text-xs font-semibold text-charcoal">
                      {row.author_name} · <span className="font-normal text-muted">{row.author_role}</span>
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(row)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-xs)] border border-hairline px-3 text-xs font-medium text-charcoal hover:border-slate cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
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
            ))
          )}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete testimonial?"
        description={
          pendingDelete ? `Remove testimonial by ${pendingDelete.author_name}?` : ''
        }
        busy={deleting}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => void confirmDelete()}
      />
    </AdminLayout>
  );
}
