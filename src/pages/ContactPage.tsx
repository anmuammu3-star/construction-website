import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Input } from '@/components/ui/Input';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { Textarea } from '@/components/ui/Textarea';
import { fetchSiteSettings, type SiteSettingsRow } from '@/features/cms/cmsService';
import {
  PROJECT_SCOPES,
  submitInquiry,
  validateInquiryForm,
  type InquiryFormData,
  type InquirySubmitResult,
  type InquiryValidationErrors,
} from '@/features/inquiry/inquiryService';

const INITIAL_FORM_STATE: InquiryFormData = {
  fullName: '',
  email: '',
  organization: '',
  projectScope: PROJECT_SCOPES[0],
  location: '',
  message: '',
};

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialBrief = searchParams.get('brief') ?? '';

  const [formData, setFormData] = useState<InquiryFormData>(() => ({
    ...INITIAL_FORM_STATE,
    message: initialBrief,
  }));
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitResult, setSubmitResult] = useState<InquirySubmitResult | null>(null);
  const [siteSettings, setSiteSettings] = useState<SiteSettingsRow | null>(null);
  const [dbReady, setDbReady] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    fetchSiteSettings()
      .then((row) => {
        if (active && row) {
          setSiteSettings(row);
          setDbReady(true);
        }
      })
      .catch(() => {
        // Fallback to unverified notice
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setSubmitResult(null);

    const validationErrors = validateInquiryForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitInquiry(formData);
      setSubmitResult(result);
      if (result.ok) {
        setFormData(INITIAL_FORM_STATE);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Section surface="canvas" spacing="md">
        <Container>
          <p className="font-mono text-xs font-medium text-sky">Project inquiry</p>
          <Heading as="h1" scale="title" className="mt-3 max-w-3xl">
            Initiate a construction brief
          </Heading>
          <Text variant="lead" className="mt-4 max-w-2xl">
            Client-validated architectural brief submission wired to the Neon PostgreSQL{' '}
            <code className="font-mono text-sm">inquiries</code> repository.
          </Text>
        </Container>
      </Section>

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Card surface="canvas" padding="lg" className="lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Input
                    label="Full name"
                    name="fullName"
                    autoComplete="name"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    error={errors.fullName}
                    placeholder="Client or architect name"
                  />
                  <Input
                    label="Email address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    error={errors.email}
                    placeholder="name@company.example"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Input
                    label="Organization or practice"
                    name="organization"
                    autoComplete="organization"
                    value={formData.organization}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, organization: e.target.value }))
                    }
                    placeholder="Optional"
                  />
                  <Input
                    label="Site location"
                    name="location"
                    autoComplete="off"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, location: e.target.value }))
                    }
                    placeholder="City, region"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="projectScope" className="text-sm font-medium text-charcoal">
                    Project Scope <span className="text-slate">*</span>
                  </label>
                  <select
                    id="projectScope"
                    name="projectScope"
                    value={formData.projectScope}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, projectScope: e.target.value }))
                    }
                    className="min-h-[44px] w-full rounded-[var(--radius-xs)] border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-charcoal transition-colors hover:border-slate focus:border-slate"
                  >
                    {PROJECT_SCOPES.map((scope) => (
                      <option key={scope} value={scope}>
                        {scope}
                      </option>
                    ))}
                  </select>
                  {errors.projectScope && (
                    <p role="alert" className="text-xs font-medium text-[var(--color-status-error)]">
                      {errors.projectScope}
                    </p>
                  )}
                </div>

                <Textarea
                  label="Project Brief & Structural Requirements"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  error={errors.message}
                  placeholder="Outline site context, target schedule, and architectural stage…"
                />

                {submitResult && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={
                      submitResult.ok
                        ? 'rounded-[var(--radius-xs)] border border-[var(--color-status-success)] bg-[var(--color-status-success-bg)] p-4 text-sm text-[var(--color-status-success)]'
                        : 'rounded-[var(--radius-xs)] border border-[var(--color-accent-border)] bg-slate-tint p-4 text-sm text-slate'
                    }
                  >
                    {submitResult.message}
                  </div>
                )}

                <div className="pt-2">
                  <Button type="submit" variant="cta" size="lg" disabled={submitting}>
                    {submitting ? 'Submitting brief…' : 'Submit project brief'}
                  </Button>
                </div>
              </form>
            </Card>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <Card surface="canvas" padding="lg">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate">
                  BACKEND CONNECTION STATUS
                </p>
                <p className="mt-3 text-base font-semibold text-charcoal">
                  {dbReady ? 'Neon PostgreSQL Connected' : 'Checking Database Connection…'}
                </p>
                <Text variant="muted" className="mt-2">
                  {dbReady
                    ? 'Inquiries submit directly to the live Neon PostgreSQL database via Vercel Functions.'
                    : 'Run with Vercel Functions + DATABASE_URL configured to persist inquiries. This form never simulates fake email delivery.'}
                </Text>
              </Card>

              <Card surface="canvas" padding="lg">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate">
                  VERIFIED CONTACT DETAILS
                </p>
                {siteSettings?.contact_email ||
                siteSettings?.contact_phone ||
                siteSettings?.office_address ? (
                  <dl className="mt-3 flex flex-col gap-2.5 text-sm">
                    {siteSettings.contact_email && (
                      <div>
                        <dt className="font-mono text-[10px] text-muted">EMAIL</dt>
                        <dd className="text-charcoal">{siteSettings.contact_email}</dd>
                      </div>
                    )}
                    {siteSettings.contact_phone && (
                      <div>
                        <dt className="font-mono text-[10px] text-muted">PHONE</dt>
                        <dd className="text-charcoal">{siteSettings.contact_phone}</dd>
                      </div>
                    )}
                    {siteSettings.office_address && (
                      <div>
                        <dt className="font-mono text-[10px] text-muted">OFFICE</dt>
                        <dd className="text-charcoal">{siteSettings.office_address}</dd>
                      </div>
                    )}
                  </dl>
                ) : (
                  <Text variant="muted" className="mt-3">
                    Official office address, registration numbers, and direct phone lines will be
                    published here once supplied and verified by Sakric Construction.
                  </Text>
                )}
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
