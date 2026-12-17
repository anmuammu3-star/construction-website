import { useEffect, useState, type FormEvent } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { AdminAlert, AdminLoadingState } from '@/components/admin/AdminFeedback';
import { Button, Card, Divider, Input, Textarea } from '@/components/ui';
import { fetchSiteSettings, updateSiteSettings } from '@/features/cms/cmsService';
import {
  validateSiteSettingsInput,
  type SiteSettingsInput,
} from '@/features/cms/validation';

const INITIAL_SETTINGS: SiteSettingsInput = {
  companyName: 'SAKRIC CONSTRUCTION',
  tagline: 'Structural clarity, disciplined residential engineering, and built longevity.',
  establishedYear: '2013',
  verificationNotice:
    'Temporary brand identity & foundation content since 2013 — demo specification, subject to client verification.',
  contactEmail: '',
  contactPhone: '',
  officeAddress: '',
  whatsappNumber: '',
};

export function AdminSettingsPage() {
  const [form, setForm] = useState<SiteSettingsInput>(INITIAL_SETTINGS);
  const [errors, setErrors] = useState<Partial<Record<keyof SiteSettingsInput, string>>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; message: string } | null>(
    null,
  );

  useEffect(() => {
    let active = true;
    fetchSiteSettings()
      .then((row) => {
        if (!active || !row) return;
        setForm({
          companyName: row.company_name,
          tagline: row.tagline,
          establishedYear: String(row.established_year),
          verificationNotice: row.verification_notice,
          contactEmail: row.contact_email ?? '',
          contactPhone: row.contact_phone ?? '',
          officeAddress: row.office_address ?? '',
          whatsappNumber: row.whatsapp_number ?? '',
        });
      })
      .catch((err: Error) => {
        if (active) setFeedback({ kind: 'error', message: err.message });
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setFeedback(null);

    const validationErrors = validateSiteSettingsInput(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    try {
      await updateSiteSettings({
        company_name: form.companyName.trim(),
        tagline: form.tagline.trim(),
        established_year: Number(form.establishedYear),
        verification_notice: form.verificationNotice.trim(),
        contact_email: form.contactEmail.trim() || null,
        contact_phone: form.contactPhone.trim() || null,
        office_address: form.officeAddress.trim() || null,
        whatsapp_number: form.whatsappNumber.trim() || null,
      });
      setFeedback({
        kind: 'success',
        message: 'Website content and verified contact details saved to PostgreSQL.',
      });
    } catch (err) {
      setFeedback({ kind: 'error', message: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title="Contact Details & Website Content"
      subtitle="Manage official Sakric Construction brand copy, verification notice, and contact channels."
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

      {loading ? (
        <AdminLoadingState />
      ) : (
        <Card surface="canvas" padding="lg" className="max-w-3xl">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label="Company Name"
                required
                value={form.companyName}
                onChange={(e) => setForm((p) => ({ ...p, companyName: e.target.value }))}
                error={errors.companyName}
              />
              <Input
                label="Established Year"
                required
                value={form.establishedYear}
                onChange={(e) => setForm((p) => ({ ...p, establishedYear: e.target.value }))}
                error={errors.establishedYear}
              />
            </div>

            <Input
              label="Editorial Tagline"
              required
              value={form.tagline}
              onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
              error={errors.tagline}
            />

            <Textarea
              label="Verification Notice"
              rows={2}
              value={form.verificationNotice}
              onChange={(e) => setForm((p) => ({ ...p, verificationNotice: e.target.value }))}
            />

            <Divider />

            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label="Official Contact Email"
                type="email"
                value={form.contactEmail}
                onChange={(e) => setForm((p) => ({ ...p, contactEmail: e.target.value }))}
                error={errors.contactEmail}
                placeholder="office@sakric.com"
              />
              <Input
                label="Official Phone Number"
                value={form.contactPhone}
                onChange={(e) => setForm((p) => ({ ...p, contactPhone: e.target.value }))}
                placeholder="+..."
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label="WhatsApp Business Number"
                value={form.whatsappNumber}
                onChange={(e) => setForm((p) => ({ ...p, whatsappNumber: e.target.value }))}
                placeholder="Digits with country code"
              />
              <Input
                label="Office Address"
                value={form.officeAddress}
                onChange={(e) => setForm((p) => ({ ...p, officeAddress: e.target.value }))}
                placeholder="Street, District, City"
              />
            </div>

            <div className="pt-2">
              <Button type="submit" variant="primary" size="lg" disabled={saving}>
                {saving ? 'Saving Settings...' : 'Save Website Settings'}
              </Button>
            </div>
          </form>
        </Card>
      )}
    </AdminLayout>
  );
}
