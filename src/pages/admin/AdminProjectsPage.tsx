import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, Upload } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import {
  AdminAlert,
  AdminEmptyState,
  AdminLoadingState,
} from '@/components/admin/AdminFeedback';
import { Badge, Button, Card, Input, Textarea } from '@/components/ui';
import {
  createProject,
  deleteProject,
  listAllProjects,
  updateProject,
  type ProjectRow,
} from '@/features/cms/cmsService';
import { deleteStorageImage, uploadProjectImage } from '@/features/cms/storageService';
import {
  toUrlSlug,
  validateProjectInput,
  type ProjectInput,
} from '@/features/cms/validation';

const EMPTY_FORM: ProjectInput = {
  title: '',
  slug: '',
  location: '',
  completionYear: '',
  typology: 'Private Residence',
  summary: '',
  structuralScope: '',
  isFeatured: false,
  isVerified: false,
};

export function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ProjectInput, string>>>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null);
  const [currentImagePath, setCurrentImagePath] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; message: string } | null>(
    null,
  );
  const [pendingDelete, setPendingDelete] = useState<ProjectRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadProjects = async (): Promise<void> => {
    setLoading(true);
    try {
      const rows = await listAllProjects();
      setProjects(rows);
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProjects();
  }, []);

  const resetEditor = (): void => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setImageFile(null);
    setCurrentImageUrl(null);
    setCurrentImagePath(null);
  };

  const handleEdit = (row: ProjectRow): void => {
    setEditingId(row.id);
    setForm({
      title: row.title,
      slug: row.slug,
      location: row.location,
      completionYear: row.completion_year ? String(row.completion_year) : '',
      typology: row.typology,
      summary: row.summary ?? '',
      structuralScope: row.structural_scope ?? '',
      isFeatured: row.is_featured,
      isVerified: row.is_verified,
    });
    setCurrentImageUrl(row.image_url);
    setCurrentImagePath(row.image_path);
    setImageFile(null);
    setErrors({});
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0] ?? null;
    setImageFile(file);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setFeedback(null);

    const normalized: ProjectInput = {
      ...form,
      slug: form.slug.trim() ? toUrlSlug(form.slug) : toUrlSlug(form.title),
    };
    const validationErrors = validateProjectInput(normalized);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    try {
      let nextImageUrl = currentImageUrl;
      let nextImagePath = currentImagePath;

      if (imageFile) {
        const uploadRes = await uploadProjectImage(imageFile, 'projects');
        if (!uploadRes.ok) {
          setFeedback({ kind: 'error', message: uploadRes.errorMessage ?? 'Image upload failed.' });
          return;
        }
        if (currentImagePath) {
          await deleteStorageImage(currentImagePath);
        }
        nextImageUrl = uploadRes.publicUrl ?? null;
        nextImagePath = uploadRes.storagePath ?? null;
      }

      const payload = {
        title: normalized.title.trim(),
        slug: normalized.slug,
        location: normalized.location.trim(),
        completion_year: normalized.completionYear.trim()
          ? Number(normalized.completionYear)
          : null,
        typology: normalized.typology.trim(),
        summary: normalized.summary.trim() || null,
        structural_scope: normalized.structuralScope.trim() || null,
        image_url: nextImageUrl,
        image_path: nextImagePath,
        is_featured: normalized.isFeatured,
        is_verified: normalized.isVerified,
      };

      if (editingId) {
        await updateProject(editingId, payload);
        setFeedback({ kind: 'success', message: 'Project updated in PostgreSQL.' });
      } else {
        await createProject(payload);
        setFeedback({ kind: 'success', message: 'Project created in PostgreSQL.' });
      }

      resetEditor();
      await loadProjects();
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
      await deleteProject(pendingDelete.id);
      if (pendingDelete.image_path) {
        await deleteStorageImage(pendingDelete.image_path);
      }
      if (editingId === pendingDelete.id) resetEditor();
      setFeedback({ kind: 'success', message: `Deleted "${pendingDelete.title}".` });
      setPendingDelete(null);
      await loadProjects();
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout
      title="Projects & Storage Media"
      subtitle="Create, edit, verify, and delete construction projects with Supabase Storage image uploads."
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
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-charcoal">
              {editingId ? 'Edit Project' : 'New Project'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetEditor}
                className="font-mono text-xs text-slate underline cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
            <Input
              label="Project Title"
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              error={errors.title}
              placeholder="e.g., Courtyard Concrete Residence"
            />
            <Input
              label="URL Slug"
              value={form.slug}
              onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
              error={errors.slug}
              hint="Auto-generated from title if left blank."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Location"
                required
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                error={errors.location}
                placeholder="City, Region"
              />
              <Input
                label="Completion Year"
                value={form.completionYear}
                onChange={(e) => setForm((p) => ({ ...p, completionYear: e.target.value }))}
                error={errors.completionYear}
                placeholder="2025"
              />
            </div>
            <Input
              label="Typology"
              required
              value={form.typology}
              onChange={(e) => setForm((p) => ({ ...p, typology: e.target.value }))}
              error={errors.typology}
            />
            <Textarea
              label="Architectural Summary"
              rows={3}
              value={form.summary}
              onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
            />
            <Textarea
              label="Structural Scope"
              rows={2}
              value={form.structuralScope}
              onChange={(e) => setForm((p) => ({ ...p, structuralScope: e.target.value }))}
            />

            <div className="flex flex-col gap-2">
              <label htmlFor="project-image-upload" className="text-sm font-medium text-charcoal">
                Project Image (Supabase Storage · max 5MB)
              </label>
              <label
                htmlFor="project-image-upload"
                className="flex min-h-[44px] items-center gap-2.5 rounded-[var(--radius-xs)] border border-dashed border-hairline-strong bg-surface px-3.5 py-2 text-xs text-graphite hover:border-slate cursor-pointer"
              >
                <Upload className="h-4 w-4 text-slate" aria-hidden="true" />
                <span>{imageFile ? imageFile.name : 'Choose JPEG, PNG, WebP, or AVIF...'}</span>
              </label>
              <input
                id="project-image-upload"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={handleFileChange}
                className="sr-only"
              />
              {currentImageUrl && !imageFile && (
                <img
                  src={currentImageUrl}
                  alt="Current project visual"
                  className="mt-1 h-28 w-full rounded-[var(--radius-xs)] border border-hairline object-cover"
                />
              )}
            </div>

            <div className="flex flex-wrap gap-5 pt-1 text-sm text-charcoal">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isVerified}
                  onChange={(e) => setForm((p) => ({ ...p, isVerified: e.target.checked }))}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Verified (Publicly Visible)</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm((p) => ({ ...p, isFeatured: e.target.checked }))}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Featured</span>
              </label>
            </div>

            <Button type="submit" variant="primary" size="lg" disabled={saving} className="mt-2">
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? 'Saving...' : editingId ? 'Update Project' : 'Create Project'}</span>
            </Button>
          </form>
        </Card>

        <div className="flex flex-col gap-4 lg:col-span-7">
          {loading ? (
            <AdminLoadingState />
          ) : projects.length === 0 ? (
            <AdminEmptyState
              title="No projects in database"
              description="Use the form on the left to add a verified residential or structural project."
            />
          ) : (
            projects.map((row) => (
              <Card key={row.id} surface="canvas" padding="md">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    {row.image_url && (
                      <img
                        src={row.image_url}
                        alt={row.title}
                        className="h-16 w-24 shrink-0 rounded-[var(--radius-xs)] border border-hairline object-cover"
                      />
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={row.is_verified ? 'slate' : 'neutral'}>
                          {row.is_verified ? 'VERIFIED' : 'DRAFT'}
                        </Badge>
                        {row.is_featured && <Badge variant="outline">FEATURED</Badge>}
                      </div>
                      <h3 className="mt-2 text-base font-semibold text-charcoal">{row.title}</h3>
                      <p className="text-xs text-muted">
                        {row.typology} · {row.location}
                        {row.completion_year ? ` · ${row.completion_year}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(row)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-xs)] border border-hairline px-3 text-xs font-medium text-charcoal hover:border-slate hover:text-slate cursor-pointer"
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
        title="Delete project?"
        description={
          pendingDelete
            ? `This permanently deletes "${pendingDelete.title}" and any uploaded Storage media.`
            : ''
        }
        busy={deleting}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => void confirmDelete()}
      />
    </AdminLayout>
  );
}
