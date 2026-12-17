import { getSqlClient, isDatabaseConfigured } from '../_lib/db.js';
import {
  buildLogoutCookie,
  buildSessionCookie,
  getAuthenticatedAdmin,
  hashPassword,
  verifyPassword,
} from '../_lib/auth.js';
import {
  errorResponse,
  isValidEmail,
  jsonResponse,
  parseJsonBody,
} from '../_lib/http.js';

interface AuthActionBody {
  action?: 'login' | 'logout' | 'bootstrap';
  email?: string;
  password?: string;
}

export async function GET(request: Request): Promise<Response> {
  if (!isDatabaseConfigured()) {
    return jsonResponse({
      configured: false,
      authenticated: false,
      isAdmin: false,
      hasAdminAccount: false,
      profile: null,
      reason: 'Neon DATABASE_URL environment variable is not configured.',
    });
  }

  try {
    const sql = getSqlClient();
    const countRows = await sql.query(
      `SELECT COUNT(*)::int AS cnt FROM public.admin_accounts`,
    );
    const hasAdminAccount = Number(countRows[0]?.cnt ?? 0) > 0;

    const profile = await getAuthenticatedAdmin(request);
    if (!profile) {
      return jsonResponse({
        configured: true,
        authenticated: false,
        isAdmin: false,
        hasAdminAccount,
        profile: null,
      });
    }

    return jsonResponse({
      configured: true,
      authenticated: true,
      isAdmin: true,
      hasAdminAccount,
      email: profile.email,
      profile,
    });
  } catch (err) {
    console.error('[api/admin/auth] GET failed:', err);
    return errorResponse(500, 'Unable to verify administrator session.');
  }
}

export async function POST(request: Request): Promise<Response> {
  if (!isDatabaseConfigured()) {
    return errorResponse(503, 'Database connection is not configured.');
  }

  const body = await parseJsonBody<AuthActionBody>(request);
  if (!body || !body.action) {
    return errorResponse(400, 'Missing auth action.');
  }

  if (body.action === 'logout') {
    return jsonResponse(
      { ok: true, message: 'Signed out.' },
      { headers: { 'Set-Cookie': buildLogoutCookie(request) } },
    );
  }

  const email = (body.email ?? '').trim().toLowerCase();
  const password = body.password ?? '';

  if (!isValidEmail(email)) {
    return errorResponse(400, 'Please enter a valid administrator email address.');
  }
  if (password.length < 8) {
    return errorResponse(400, 'Password must be at least 8 characters long.');
  }

  const sql = getSqlClient();

  try {
    if (body.action === 'bootstrap') {
      const countRows = await sql.query(
        `SELECT COUNT(*)::int AS cnt FROM public.admin_accounts`,
      );
      if (Number(countRows[0]?.cnt ?? 0) > 0) {
        return errorResponse(
          403,
          'An administrator account is already registered. Please sign in instead.',
        );
      }

      const passwordHash = hashPassword(password);
      const inserted = await sql.query(
        `INSERT INTO public.admin_accounts (email, password_hash, role, is_active)
         VALUES ($1, $2, 'admin', TRUE)
         RETURNING id, email, role`,
        [email, passwordHash],
      );
      const account = inserted[0] as {
        id: string;
        email: string;
        role: 'admin' | 'editor';
      };

      return jsonResponse(
        {
          ok: true,
          message: 'Initial administrator account created and signed in.',
        },
        {
          status: 201,
          headers: { 'Set-Cookie': buildSessionCookie(request, account) },
        },
      );
    }

    if (body.action === 'login') {
      const rows = await sql.query(
        `SELECT id, email, password_hash, role, is_active
         FROM public.admin_accounts
         WHERE email = $1
         LIMIT 1`,
        [email],
      );
      const account = rows[0] as
        | {
            id: string;
            email: string;
            password_hash: string;
            role: 'admin' | 'editor';
            is_active: boolean;
          }
        | undefined;

      if (!account || !account.is_active || !verifyPassword(password, account.password_hash)) {
        return errorResponse(401, 'Invalid administrator email or password.');
      }

      return jsonResponse(
        { ok: true, message: 'Signed in cleanly.' },
        { headers: { 'Set-Cookie': buildSessionCookie(request, account) } },
      );
    }

    return errorResponse(400, 'Unsupported authentication action.');
  } catch (err) {
    console.error('[api/admin/auth] POST failed:', err);
    return errorResponse(500, 'Authentication request failed.');
  }
}
