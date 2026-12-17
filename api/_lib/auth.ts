import crypto from 'node:crypto';
import { getSqlClient } from './db.js';

export const ADMIN_COOKIE_NAME = 'sakric_admin_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export interface SessionAdminProfile {
  user_id: string;
  email: string;
  role: 'admin' | 'editor';
  is_active: boolean;
  created_at: string;
}

interface SessionPayload {
  sub: string;
  email: string;
  role: 'admin' | 'editor';
  exp: number;
}

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!secret || secret.length < 32) {
    throw new Error('ADMIN_SESSION_SECRET environment variable must be at least 32 characters.');
  }
  return secret;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') {
    return false;
  }
  const [, salt, hexDigest] = parts;
  if (!salt || !hexDigest) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hexDigest, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function signToken(payload: SessionPayload): string {
  const secret = getSessionSecret();
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): SessionPayload | null {
  try {
    const secret = getSessionSecret();
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encoded, sig] = parts;
    if (!encoded || !sig) return null;

    const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest();
    const providedSig = Buffer.from(sig, 'base64url');
    if (expectedSig.length !== providedSig.length) return null;
    if (!crypto.timingSafeEqual(expectedSig, providedSig)) return null;

    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload;
    if (!parsed.sub || !parsed.email || typeof parsed.exp !== 'number') return null;
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function buildSessionCookie(request: Request, account: { id: string; email: string; role: 'admin' | 'editor' }): string {
  const token = signToken({
    sub: account.id,
    email: account.email,
    role: account.role,
    exp: Date.now() + SESSION_TTL_MS,
  });

  const isHttps =
    request.headers.get('x-forwarded-proto') === 'https' ||
    request.url.startsWith('https://');
  const secureFlag = isHttps ? '; Secure' : '';

  return `${ADMIN_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}${secureFlag}`;
}

export function buildLogoutCookie(request: Request): string {
  const isHttps =
    request.headers.get('x-forwarded-proto') === 'https' ||
    request.url.startsWith('https://');
  const secureFlag = isHttps ? '; Secure' : '';
  return `${ADMIN_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag}`;
}

function readCookieValue(request: Request, name: string): string | null {
  const raw = request.headers.get('cookie');
  if (!raw) return null;
  for (const segment of raw.split(';')) {
    const trimmed = segment.trim();
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex);
    if (key === name) {
      return trimmed.slice(eqIndex + 1);
    }
  }
  return null;
}

export async function getAuthenticatedAdmin(request: Request): Promise<SessionAdminProfile | null> {
  const token = readCookieValue(request, ADMIN_COOKIE_NAME);
  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload) return null;

  const sql = getSqlClient();
  const rows = await sql.query(
    `SELECT id, email, role, is_active, created_at
     FROM public.admin_accounts
     WHERE id = $1 AND is_active = TRUE
     LIMIT 1`,
    [payload.sub],
  );

  const row = rows[0] as
    | { id: string; email: string; role: 'admin' | 'editor'; is_active: boolean; created_at: string }
    | undefined;
  if (!row) return null;

  return {
    user_id: row.id,
    email: row.email,
    role: row.role,
    is_active: row.is_active,
    created_at: row.created_at,
  };
}
