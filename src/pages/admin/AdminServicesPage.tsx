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
  createService,
  deleteService,
  listAllServices,
  updateService,
  type ServiceRow,
} from '@/features/cms/cmsService';
import {
  toUrlSlug,
  validateServiceInput,
  type ServiceInput,
} from '@/features/cms/validation';

const EMPTY_FORM: ServiceInput = {
  code: '',
  slug: '',
  title: '',
  shortSummary: '',
  overview: '',
  deliverablesText: '',
  structuralFocusText: '',
  targetClients: '',
  sortOrder: '0',
  isPublished: true,
};

export function AdminServicesPage() {
  const [services, setServices] = useState<ServiceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ServiceInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ServiceInput, string>>>({});
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; message: string } | null>(
    null,
  );
  const [pendingDelete, setPendingDelete] = useState<ServiceRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadServices = async (): Promise<void> => {
    setLoading(true);
    try {
      setServices(await listAllServices());
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadServices();
  }, []);

  const resetForm = (): void => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const handleEdit = (row: ServiceRow): void => {
    setEditingId(row.id);
    setForm({
      code: row.code,
      slug: row.slug,
      title: row.title,
      shortSummary: row.short_summary,
      overview: row.overview,
      deliverablesText: row.deliverables.join('\n'),
      structuralFocusText: row.structural_focus.join('\n'),
      targetClients: row.target_clients,
      sortOrder: String(row.sort_order),
      isPublished: row.is_published,
    });
    setErrors({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setFeedback(null);

    const normalized: ServiceInput = {
      ...form,
      slug: form.slug.trim() ? toUrlSlug(form.slug) : toUrlSlug(form.title),
    };
    const validationErrors = validateServiceInput(normalized);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    try {
      const payload = {
        code: normalized.code.trim(),
        slug: normalized.slug,
        title: normalized.title.trim(),
        short_summary: normalized.shortSummary.trim(),
        overview: normalized.overview.trim(),
        deliverables: normalized.deliverablesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        structural_focus: normalized.structuralFocusText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        target_clients: normalized.targetClients.trim(),
        sort_order: Number(normalized.sortOrder) || 0,
        is_published: normalized.isPublished,
      };

      if (editingId) {
        await updateService(editingId, payload);
        setFeedback({ kind: 'success', message: 'Service updated.' });
      } else {
        await createService(payload);
        setFeedback({ kind: 'success', message: 'Service created.' });
      }

      resetForm();
      await loadServices();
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
      await deleteService(pendingDelete.id);
      if (editingId === pendingDelete.id) resetForm();
      setFeedback({ kind: 'success', message: `Deleted "${pendingDelete.title}".` });
      setPendingDelete(null);
      await loadServices();
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout
      title="Service Management"
      subtitle="Manage architectural and structural engineering service scopes stored in PostgreSQL."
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
              {editingId ? 'Edit Service' : 'New Service'}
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
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Code"
                required
                value={form.code}
                onChange={(e) => setForm((p) => ({ ...p, code: e.target.value }))}
                error={errors.code}
                placeholder="SVC-01"
              />
              <Input
                label="Sort Order"
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm((p) => ({ ...p, sortOrder: e.target.value }))}
              />
            </div>

            <Input
              label="Title"
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              error={errors.title}
            />
            <Input
              label="URL Slug"
              value={form.slug}
              onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
              error={errors.slug}
            />
            <Input
              label="Short Summary"
              required
              value={form.shortSummary}
              onChange={(e) => setForm((p) => ({ ...p, shortSummary: e.target.value }))}
              error={errors.shortSummary}
            />
            <Textarea
              label="Detailed Overview"
              required
              rows={3}
              value={form.overview}
              onChange={(e) => setForm((p) => ({ ...p, overview: e.target.value }))}
              error={errors.overview}
            />
            <Textarea
              label="Deliverables (one per line)"
              rows={3}
              value={form.deliverablesText}
              onChange={(e) => setForm((p) => ({ ...p, deliverablesText: e.target.value }))}
            />
            <Textarea
              label="Structural Focus (one per line)"
              rows={2}
              value={form.structuralFocusText}
              onChange={(e) => setForm((p) => ({ ...p, structuralFocusText: e.target.value }))}
            />
            <Input
              label="Target Clients"
              value={form.targetClients}
              onChange={(e) => setForm((p) => ({ ...p, targetClients: e.target.value }))}
            />

            <label className="inline-flex items-center gap-2 text-sm text-charcoal cursor-pointer">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm((p) => ({ ...p, isPublished: e.target.checked }))}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              <span>Published</span>
            </label>

            <Button type="submit" variant="primary" size="lg" disabled={saving}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? 'Saving...' : editingId ? 'Update Service' : 'Create Service'}</span>
            </Button>
          </form>
        </Card>

        <div className="flex flex-col gap-4 lg:col-span-7">
          {loading ? (
            <AdminLoadingState />
          ) : services.length === 0 ? (
            <AdminEmptyState
              title="No services stored yet"
              description="Add verified service capabilities using the form on the left."
            />
          ) : (
            services.map((row) => (
              <Card key={row.id} surface="canvas" padding="md">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-slate">{row.code}</span>
                      <Badge variant={row.is_published ? 'slate' : 'neutral'}>
                        {row.is_published ? 'PUBLISHED' : 'DRAFT'}
                      </Badge>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-charcoal">{row.title}</h3>
                    <p className="mt-1 text-xs text-graphite">{row.short_summary}</p>
                  </div>
                  <div className="flex items-center gap-2">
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
        title="Delete service?"
        description={
          pendingDelete
            ? `Remove "${pendingDelete.title}" from the PostgreSQL services table?`
            : ''
        }
        busy={deleting}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => void confirmDelete()}
      />
    </AdminLayout>
  );
}
