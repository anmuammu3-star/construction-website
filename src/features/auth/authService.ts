import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase/client';
import type { Database } from '@/lib/supabase/types';

export type AdminProfile = Database['public']['Tables']['admin_profiles']['Row'];

export interface AdminSessionResult {
  configured: boolean;
  authenticated: boolean;
  isAdmin: boolean;
  userId: string | null;
  email: string | null;
  profile: AdminProfile | null;
  errorMessage?: string;
}

/**
 * Verifies both Supabase Auth session AND active membership in `public.admin_profiles`.
 */
export async function getAdminSessionStatus(): Promise<AdminSessionResult> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      authenticated: false,
      isAdmin: false,
      userId: null,
      email: null,
      profile: null,
    };
  }

  const client = getSupabaseClient();
  if (!client) {
    return {
      configured: false,
      authenticated: false,
      isAdmin: false,
      userId: null,
      email: null,
      profile: null,
    };
  }

  const { data: sessionData, error: sessionError } = await client.auth.getSession();
  if (sessionError) {
    return {
      configured: true,
      authenticated: false,
      isAdmin: false,
      userId: null,
      email: null,
      profile: null,
      errorMessage: sessionError.message,
    };
  }

  const session = sessionData.session;
  if (!session?.user) {
    return {
      configured: true,
      authenticated: false,
      isAdmin: false,
      userId: null,
      email: null,
      profile: null,
    };
  }

  const { data: profile, error: profileError } = await client
    .from('admin_profiles')
    .select('*')
    .eq('user_id', session.user.id)
    .eq('is_active', true)
    .maybeSingle();

  if (profileError) {
    return {
      configured: true,
      authenticated: true,
      isAdmin: false,
      userId: session.user.id,
      email: session.user.email ?? null,
      profile: null,
      errorMessage: profileError.message,
    };
  }

  return {
    configured: true,
    authenticated: true,
    isAdmin: Boolean(profile),
    userId: session.user.id,
    email: session.user.email ?? null,
    profile: profile ?? null,
  };
}

export async function signInAdmin(
  email: string,
  password: string,
): Promise<{ ok: boolean; message: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      message: 'Supabase environment variables are not configured.',
    };
  }

  const cleanEmail = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, message: 'Enter a valid administrator email address.' };
  }
  if (password.length < 6) {
    return { ok: false, message: 'Password must be at least 6 characters.' };
  }

  const { error } = await client.auth.signInWithPassword({
    email: cleanEmail,
    password,
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  const status = await getAdminSessionStatus();
  if (!status.isAdmin) {
    await client.auth.signOut();
    return {
      ok: false,
      message: 'Signed-in account is not authorized in admin_profiles.',
    };
  }

  return { ok: true, message: 'Signed in cleanly.' };
}

export async function signOutAdmin(): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;
  await client.auth.signOut();
}
