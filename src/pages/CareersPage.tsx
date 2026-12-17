import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Input } from '@/components/ui/Input';
import { Section } from '@/components/ui/Section';
import { Text } from '@/components/ui/Text';
import { Textarea } from '@/components/ui/Textarea';
import { PageHero } from '@/components/sections/PageHero';
import { CAREER_ROLE_SLOTS } from '@/data/practice';
import {
  submitCareerApplication,
  type CareerSubmitResult,
} from '@/features/careers/careerService';
import {
  validateCareerApplicationInput,
  type CareerApplicationInput,
} from '@/features/cms/validation';

const INITIAL_APPLICATION: CareerApplicationInput = {
  roleTitle: CAREER_ROLE_SLOTS[0].title,
  applicantName: '',
  applicantEmail: '',
  phone: '',
  portfolioUrl: '',
  coverNote: '',
};

export function CareersPage() {
  const [form, setForm] = useState<CareerApplicationInput>(INITIAL_APPLICATION);
  const [errors, setErrors] = useState<Partial<Record<keyof CareerApplicationInput, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<CareerSubmitResult | null>(null);

  const handleApplyClick = (roleTitle: string): void => {
    setForm((prev) => ({ ...prev, roleTitle }));
    const el = document.getElementById('career-application-form');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setResult(null);

    const validationErrors = validateCareerApplicationInput(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await submitCareerApplication(form);
      setResult(res);
      if (res.ok) {
        setForm(INITIAL_APPLICATION);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Careers · Demo role openings"
        title="Build alongside structural engineers and site craftsmen."
        lead="Role templates prepared for Sakric Construction recruitment. Applications submit directly to the Supabase career_applications table when configured."
      />

      <Section surface="offwhite" spacing="lg" bordered>
        <Container>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
            <div>
              <p className="font-mono text-[13px] font-medium text-sky">
                Recruitment status · Demo architecture
              </p>
              <p className="mt-1 text-[15px] text-graphite">
                Select any role below to prefill the application form.
              </p>
            </div>
            <Badge variant="outline">Subject to client activation</Badge>
          </div>

          <div className="divide-y divide-hairline border-b border-hairline">
            {CAREER_ROLE_SLOTS.map((role) => (
              <div
                key={role.code}
                className="grid gap-6 py-9 lg:grid-cols-12 lg:items-start lg:gap-10"
              >
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[13px] text-sky">
                    <span>{role.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.type}</span>
                  </div>
                  <Heading as="h2" scale="section" className="mt-2">
                    {role.title}
                  </Heading>
                  <p className="mt-2 font-mono text-[13px] text-muted">{role.status}</p>
                  <Text variant="body" className="mt-3 text-[15px]">
                    {role.summary}
                  </Text>
                </div>

                <div className="lg:col-span-5">
                  <p className="font-mono text-[13px] font-medium text-muted">
                    Core expectations
                  </p>
                  <ul className="mt-3 flex flex-col gap-2.5 border-t border-hairline pt-4">
                    {role.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2.5 text-[15px] text-graphite">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-sky"
                          aria-hidden="true"
                        />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex lg:col-span-2 lg:justify-end">
                  <Button
                    variant="secondary"
                    onClick={() => handleApplyClick(role.title)}
                    className="w-full lg:w-auto"
                  >
                    Apply for role
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="career-application-form" surface="canvas" spacing="lg" bordered>
        <Container size="narrow">
          <Heading as="h2" scale="eyebrow">
            DIRECT APPLICATION
          </Heading>
          <Heading as="h3" scale="section" className="mt-2">
            Submit Career Application
          </Heading>

          <Card surface="offwhite" padding="lg" className="mt-8">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="career-role-select" className="text-sm font-medium text-charcoal">
                  Target Role <span className="text-slate">*</span>
                </label>
                <select
                  id="career-role-select"
                  value={form.roleTitle}
                  onChange={(e) => setForm((p) => ({ ...p, roleTitle: e.target.value }))}
                  className="min-h-[44px] w-full rounded-[var(--radius-xs)] border border-hairline-strong bg-canvas px-3.5 text-sm text-charcoal"
                >
                  {CAREER_ROLE_SLOTS.map((role) => (
                    <option key={role.code} value={role.title}>
                      {role.title}
                    </option>
                  ))}
                  <option value="General Engineering Expression of Interest">
                    General Engineering Expression of Interest
                  </option>
                </select>
                {errors.roleTitle && (
                  <p role="alert" className="text-xs font-medium text-[var(--color-status-error)]">
                    {errors.roleTitle}
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Full name"
                  name="applicantName"
                  autoComplete="name"
                  required
                  value={form.applicantName}
                  onChange={(e) => setForm((p) => ({ ...p, applicantName: e.target.value }))}
                  error={errors.applicantName}
                />
                <Input
                  label="Email address"
                  name="applicantEmail"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.applicantEmail}
                  onChange={(e) => setForm((p) => ({ ...p, applicantEmail: e.target.value }))}
                  error={errors.applicantEmail}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Phone number"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="Optional"
                />
                <Input
                  label="Portfolio or CV URL"
                  name="portfolioUrl"
                  type="url"
                  autoComplete="url"
                  value={form.portfolioUrl}
                  onChange={(e) => setForm((p) => ({ ...p, portfolioUrl: e.target.value }))}
                  error={errors.portfolioUrl}
                  placeholder="https://example.com/portfolio"
                />
              </div>

              <Textarea
                label="Experience Summary & Structural Background"
                required
                rows={4}
                value={form.coverNote}
                onChange={(e) => setForm((p) => ({ ...p, coverNote: e.target.value }))}
                error={errors.coverNote}
              />

              {result && (
                <div
                  role="status"
                  className={
                    result.ok
                      ? 'rounded-[var(--radius-xs)] border border-[var(--color-status-success)] bg-[var(--color-status-success-bg)] p-4 text-sm text-[var(--color-status-success)]'
                      : 'rounded-[var(--radius-xs)] border border-[var(--color-accent-border)] bg-slate-tint p-4 text-sm text-slate'
                  }
                >
                  {result.message}
                </div>
              )}

              <div>
                <Button type="submit" variant="cta" size="lg" disabled={submitting}>
                  {submitting ? 'Submitting application…' : 'Submit application'}
                </Button>
              </div>
            </form>
          </Card>
        </Container>
      </Section>
    </>
  );
}
