import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from './useAdminAuth';

export interface ProtectedAdminRouteProps {
  children: ReactNode;
}

/**
 * Guards all `/admin/*` management routes by verifying the HttpOnly session
 * and active Neon PostgreSQL `admin_accounts` authorization.
 */
export function ProtectedAdminRoute({ children }: ProtectedAdminRouteProps) {
  const { loading, session } = useAdminAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface px-6">
        <div className="rounded-[var(--radius-sm)] border border-hairline bg-canvas px-6 py-5 text-center shadow-[var(--shadow-subtle)]">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-slate">
            VERIFYING ADMIN SESSION
          </p>
          <p className="mt-1.5 text-xs text-muted">
            Checking administrator session &amp; Neon PostgreSQL authorization...
          </p>
        </div>
      </div>
    );
  }

  if (!session.configured || !session.authenticated || !session.isAdmin) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
