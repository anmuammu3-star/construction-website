export interface AdminProfile {
  user_id: string;
  email: string;
  role: 'admin' | 'editor';
  is_active: boolean;
  created_at: string;
}

export interface AdminSessionResult {
  configured: boolean;
  authenticated: boolean;
  isAdmin: boolean;
  hasAdminAccount?: boolean;
  email?: string | null;
  profile: AdminProfile | null;
  reason?: string;
}

/**
 * Checks active administrator HttpOnly cookie session & Neon DB authorization status.
 */
export async function getAdminSessionStatus(): Promise<AdminSessionResult> {
  try {
    const response = await fetch('/api/admin/auth', {
      method: 'GET',
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });

    const payload = (await response.json()) as AdminSessionResult;
    if (!response.ok) {
      return {
        configured: true,
        authenticated: false,
        isAdmin: false,
        hasAdminAccount: true,
        profile: null,
        reason: payload.reason ?? 'Unable to verify administrator session.',
      };
    }
    return payload;
  } catch {
    return {
      configured: false,
      authenticated: false,
      isAdmin: false,
      hasAdminAccount: false,
      profile: null,
      reason: 'Database session endpoint unavailable.',
    };
  }
}

export async function signInAdmin(
  email: string,
  password: string,
): Promise<{ ok: boolean; message: string }> {
  try {
    const response = await fetch('/api/admin/auth', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ action: 'login', email, password }),
    });

    const payload = (await response.json()) as {
      ok?: boolean;
      message?: string;
      error?: string;
    };

    if (!response.ok || !payload.ok) {
      return {
        ok: false,
        message: payload.error ?? 'Invalid administrator credentials.',
      };
    }

    return {
      ok: true,
      message: payload.message ?? 'Signed in cleanly.',
    };
  } catch (err) {
    return {
      ok: false,
      message: (err as Error).message || 'Network error during administrator sign-in.',
    };
  }
}

export async function bootstrapFirstAdmin(
  email: string,
  password: string,
): Promise<{ ok: boolean; message: string }> {
  try {
    const response = await fetch('/api/admin/auth', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ action: 'bootstrap', email, password }),
    });

    const payload = (await response.json()) as {
      ok?: boolean;
      message?: string;
      error?: string;
    };

    if (!response.ok || !payload.ok) {
      return {
        ok: false,
        message: payload.error ?? 'Unable to register initial administrator.',
      };
    }

    return {
      ok: true,
      message: payload.message ?? 'Initial administrator account created and signed in.',
    };
  } catch (err) {
    return {
      ok: false,
      message: (err as Error).message || 'Network error during setup.',
    };
  }
}

export async function signOutAdmin(): Promise<void> {
  await fetch('/api/admin/auth', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'logout' }),
  }).catch(() => undefined);
}
