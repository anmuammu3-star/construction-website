import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase/client';
import type { CareerApplicationInput } from '@/features/cms/validation';

export interface CareerSubmitResult {
  ok: boolean;
  status: 'submitted' | 'unconfigured' | 'error';
  message: string;
}

/**
 * Persists a validated career application to Supabase `career_applications` table.
 */
export async function submitCareerApplication(
  input: CareerApplicationInput,
): Promise<CareerSubmitResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      status: 'unconfigured',
      message:
        'Supabase environment variables are not configured yet. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env to accept live applications.',
    };
  }

  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      status: 'error',
      message: 'Unable to initialize Supabase client.',
    };
  }

  const { error } = await client.from('career_applications').insert({
    role_title: input.roleTitle.trim(),
    applicant_name: input.applicantName.trim(),
    applicant_email: input.applicantEmail.trim(),
    phone: input.phone.trim() || null,
    portfolio_url: input.portfolioUrl.trim() || null,
    cover_note: input.coverNote.trim(),
    status: 'new',
  });

  if (error) {
    return {
      ok: false,
      status: 'error',
      message: `Application failed: ${error.message}`,
    };
  }

  return {
    ok: true,
    status: 'submitted',
    message: 'Your application has been recorded in Supabase for review.',
  };
}
