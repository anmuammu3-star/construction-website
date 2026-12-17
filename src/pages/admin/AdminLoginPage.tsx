import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { AdminAlert } from '@/components/admin/AdminFeedback';
import { Badge, Button, Card, Container, Heading, Input, Section, Text } from '@/components/ui';
import { bootstrapFirstAdmin, signInAdmin } from '@/features/auth/authService';
import { useAdminAuth } from '@/features/auth/useAdminAuth';

export function AdminLoginPage() {
  const { loading, session, refreshSession } = useAdminAuth();
  const location = useLocation();
  const redirectTarget =
    (location.state as { from?: string } | null)?.from ?? '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'error' | 'success'; message: string } | null>(
    null,
  );

  if (!loading && session.authenticated && session.isAdmin) {
    return <Navigate to={redirectTarget} replace />;
  }

  const isFirstRunSetup = session.configured && session.hasAdminAccount === false;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    if (!email.trim() || !password) {
      setFeedback({
        kind: 'error',
        message: 'Enter both administrator email and password.',
      });
      return;
    }

    if (isFirstRunSetup && password.length < 8) {
      setFeedback({
        kind: 'error',
        message: 'Choose a password of at least 8 characters for the administrator account.',
      });
      return;
    }

    setSubmitting(true);
    try {
      let result = isFirstRunSetup
        ? await bootstrapFirstAdmin(email.trim(), password)
        : await signInAdmin(email.trim(), password);

      // If the page stayed open from before initial registration, fall back to normal sign-in
      // and refresh session state so the UI switches out of setup mode.
      if (isFirstRunSetup && !result.ok && result.message.includes('already registered')) {
        result = await signInAdmin(email.trim(), password);
        if (!result.ok) {
          await refreshSession();
        }
      }

      if (!result.ok) {
        setFeedback({ kind: 'error', message: result.message });
        return;
      }

      setFeedback({ kind: 'success', message: result.message });
      await refreshSession();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Section surface="offwhite" spacing="lg" className="min-h-[calc(100vh-5rem)]">
      <Container size="narrow">
        <Card surface="canvas" padding="lg" className="mx-auto max-w-lg">
          <div className="flex items-center justify-between gap-3 border-b border-hairline pb-4">
            <div className="flex items-center gap-2 text-slate">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-xs font-medium tracking-[0.12em]">
                SAKRIC CMS ACCESS
              </span>
            </div>
            <Badge variant={session.configured ? 'slate' : 'outline'}>
              {session.configured
                ? isFirstRunSetup
                  ? 'Initial Setup'
                  : 'Neon PostgreSQL'
                : 'Unconfigured'}
            </Badge>
          </div>

          <Heading as="h1" scale="section" className="mt-6">
            {isFirstRunSetup ? 'Create initial administrator' : 'Administrator Sign In'}
          </Heading>
          <Text variant="muted" className="mt-2">
            {isFirstRunSetup
              ? 'No administrator account exists in Neon PostgreSQL yet. Register the first authorized owner account below (one-time setup).'
              : 'Sign in with an authorized administrator account verified against Neon PostgreSQL.'}
          </Text>

          {!session.configured && (
            <div className="mt-5 rounded-[var(--radius-xs)] border border-[var(--color-accent-border)] bg-slate-tint px-4 py-3 text-sm text-slate">
              {session.reason ??
                'Database connection is not active yet. Ensure DATABASE_URL and ADMIN_SESSION_SECRET are configured on Vercel.'}
            </div>
          )}

          {feedback && (
            <div className="mt-5">
              <AdminAlert
                kind={feedback.kind}
                message={feedback.message}
                onDismiss={() => setFeedback(null)}
              />
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5" noValidate>
            <Input
              id="admin-email"
              label="Administrator Email"
              type="email"
              autoComplete="email"
              placeholder="admin@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!session.configured || submitting}
              required
            />
            <Input
              id="admin-password"
              label={isFirstRunSetup ? 'Password (min 8 characters)' : 'Password'}
              type="password"
              autoComplete={isFirstRunSetup ? 'new-password' : 'current-password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={!session.configured || submitting}
              required
            />

            <Button
              type="submit"
              variant="cta"
              size="lg"
              disabled={!session.configured || submitting}
            >
              {submitting
                ? isFirstRunSetup
                  ? 'Creating administrator…'
                  : 'Verifying session…'
                : isFirstRunSetup
                  ? 'Create Admin Account & Enter CMS'
                  : 'Sign In to CMS'}
            </Button>
          </form>

          <div className="mt-6 border-t border-hairline pt-4 text-xs text-muted">
            <Link to="/" className="text-slate hover:underline">
              ← Return to public SAKRIC CONSTRUCTION website
            </Link>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
