import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Badge, Button, Card, Container, Input, Text } from '@/components/ui';
import { AdminAlert } from '@/components/admin/AdminFeedback';
import { BRAND_CONFIG } from '@/config/brand';
import { signInAdmin } from '@/features/auth/authService';
import { useAdminAuth } from '@/features/auth/useAdminAuth';

export function AdminLoginPage() {
  const { loading, session, refreshSession } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: string } | null)?.from || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!loading && session.authenticated && session.isAdmin) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const result = await signInAdmin(email, password);
      if (!result.ok) {
        setErrorMsg(result.message);
        return;
      }
      await refreshSession();
      navigate(redirectTo, { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-12">
      <Container size="narrow" className="max-w-md px-0">
        <Card surface="canvas" padding="lg">
          <div className="flex items-center justify-between gap-3">
            <Badge variant="slate">
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>ADMIN AUTHENTICATION</span>
            </Badge>
            <Link to="/" className="font-mono text-xs text-muted hover:text-slate">
              Public Site
            </Link>
          </div>

          <h1 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-charcoal">
            {BRAND_CONFIG.name} CMS
          </h1>
          <Text variant="muted" className="mt-1.5">
            Sign in with an authorized Supabase Auth administrator account listed in{' '}
            <code className="font-mono text-xs">public.admin_profiles</code>.
          </Text>

          {!loading && !session.configured && (
            <div className="mt-5 rounded-[var(--radius-xs)] border border-[var(--color-accent-border)] bg-slate-tint p-4 text-xs leading-relaxed text-slate">
              <strong>Supabase Not Configured:</strong> Add{' '}
              <code className="font-mono">VITE_SUPABASE_URL</code> and{' '}
              <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> to{' '}
              <code className="font-mono">.env</code> and run the SQL migrations in{' '}
              <code className="font-mono">supabase/migrations/</code> to activate login.
            </div>
          )}

          {errorMsg && (
            <div className="mt-5">
              <AdminAlert kind="error" message={errorMsg} onDismiss={() => setErrorMsg(null)} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
            <Input
              label="Administrator Email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@sakric.example"
            />
            <Input
              label="Password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitting || !session.configured}
              className="mt-2 w-full"
            >
              {submitting ? 'Authenticating...' : 'Sign In to CMS'}
            </Button>
          </form>
        </Card>
      </Container>
    </div>
  );
}
