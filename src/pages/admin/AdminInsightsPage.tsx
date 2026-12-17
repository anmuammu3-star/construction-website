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
  createInsight,
  deleteInsight,
  listAllInsights,
  updateInsight,
  type InsightRow,
} from '@/features/cms/cmsService';
import {
  toUrlSlug,
  validateInsightInput,
  type InsightInput,
} from '@/features/cms/validation';

const EMPTY_FORM: InsightInput = {
  code: '',
  slug: '',
  category: 'Structural Craft',
  title: '',
  excerpt: '',
  body: '',
  readTime: '4 min read',
  isPublished: false,
};

export function AdminInsightsPage() {
  const [articles, setArticles] = useState<InsightRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<InsightInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InsightInput, string>>>({});
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; message: string } | null>(
    null,
  );
  const [pendingDelete, setPendingDelete] = useState<InsightRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadInsights = async (): Promise<void> => {
    setLoading(true);
    try {
      setArticles(await listAllInsights());
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadInsights();
  }, []);

  const resetForm = (): void => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const handleEdit = (row: InsightRow): void => {
    setEditingId(row.id);
    setForm({
      code: row.code,
      slug: row.slug,
      category: row.category,
      title: row.title,
      excerpt: row.excerpt,
      body: row.body,
      readTime: row.read_time,
      isPublished: row.is_published,
    });
    setErrors({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setFeedback(null);

    const normalized: InsightInput = {
      ...form,
      slug: form.slug.trim() ? toUrlSlug(form.slug) : toUrlSlug(form.title),
    };
    const validationErrors = validateInsightInput(normalized);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    try {
      const payload = {
        code: normalized.code.trim(),
        slug: normalized.slug,
        category: normalized.category.trim(),
        title: normalized.title.trim(),
        excerpt: normalized.excerpt.trim(),
        body: normalized.body.trim(),
        read_time: normalized.readTime.trim() || '4 min read',
        is_published: normalized.isPublished,
        published_at: normalized.isPublished ? new Date().toISOString() : null,
      };

      if (editingId) {
        await updateInsight(editingId, payload);
        setFeedback({ kind: 'success', message: 'Insight updated.' });
      } else {
        await createInsight(payload);
        setFeedback({ kind: 'success', message: 'Insight created.' });
      }

      resetForm();
      await loadInsights();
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
      await deleteInsight(pendingDelete.id);
      if (editingId === pendingDelete.id) resetForm();
      setFeedback({ kind: 'success', message: `Deleted "${pendingDelete.title}".` });
      setPendingDelete(null);
      await loadInsights();
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout
      title="Blog & Insights Management"
      subtitle="Draft, publish, and archive technical construction articles and field notes."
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
              {editingId ? 'Edit Article' : 'New Technical Article'}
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
                placeholder="INS-01"
              />
              <Input
                label="Category"
                required
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                error={errors.category}
              />
            </div>

            <Input
              label="Article Title"
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              error={errors.title}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="URL Slug"
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                error={errors.slug}
              />
              <Input
                label="Read Time"
                value={form.readTime}
                onChange={(e) => setForm((p) => ({ ...p, readTime: e.target.value }))}
              />
            </div>
            <Textarea
              label="Excerpt"
              required
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
              error={errors.excerpt}
            />
            <Textarea
              label="Article Body"
              required
              rows={6}
              value={form.body}
              onChange={(e) => setForm((p) => ({ ...p, body: e.target.value }))}
              error={errors.body}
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
              <span>{saving ? 'Saving...' : editingId ? 'Update Article' : 'Create Article'}</span>
            </Button>
          </form>
        </Card>

        <div className="flex flex-col gap-4 lg:col-span-7">
          {loading ? (
            <AdminLoadingState />
          ) : articles.length === 0 ? (
            <AdminEmptyState
              title="No articles in PostgreSQL yet"
              description="Create your first technical brief or field note using the editor."
            />
          ) : (
            articles.map((row) => (
              <Card key={row.id} surface="canvas" padding="md">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-slate">{row.code}</span>
                      <Badge variant={row.is_published ? 'slate' : 'neutral'}>
                        {row.is_published ? 'PUBLISHED' : 'DRAFT'}
                      </Badge>
                      <span className="font-mono text-[11px] text-muted">{row.category}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-charcoal">{row.title}</h3>
                    <p className="mt-1 text-xs text-graphite">{row.excerpt}</p>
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
        title="Delete article?"
        description={pendingDelete ? `Permanently delete "${pendingDelete.title}"?` : ''}
        busy={deleting}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => void confirmDelete()}
      />
    </AdminLayout>
  );
}
