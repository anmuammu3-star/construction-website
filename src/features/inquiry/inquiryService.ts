import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase/client';

export interface InquiryFormData {
  fullName: string;
  email: string;
  organization: string;
  projectScope: string;
  location: string;
  message: string;
}

export type InquiryValidationErrors = Partial<Record<keyof InquiryFormData, string>>;

export interface InquirySubmitResult {
  ok: boolean;
  status: 'submitted' | 'unconfigured' | 'error';
  message: string;
}

export const PROJECT_SCOPES: readonly string[] = [
  'Residential New Build',
  'Architectural Renovation & Structural Extension',
  'Commercial / Mixed-Use Construction',
  'Pre-Construction Engineering & Feasibility',
] as const;

export function validateInquiryForm(data: InquiryFormData): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(data.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!data.projectScope.trim()) {
    errors.projectScope = 'Please select a project scope.';
  }

  if (data.message.trim().length < 20) {
    errors.message = 'Please include a brief project summary (at least 20 characters).';
  }

  return errors;
}

/**
 * Persists a validated construction inquiry to Supabase `inquiries` table.
 * Reports honestly if Supabase credentials are not configured instead of simulating a fake send.
 */
export async function submitInquiry(data: InquiryFormData): Promise<InquirySubmitResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      status: 'unconfigured',
      message:
        'Supabase environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) are not configured yet. Configure .env to enable live database submission.',
    };
  }

  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      status: 'error',
      message: 'Unable to initialize the Supabase client.',
    };
  }

  const { error } = await client.from('inquiries').insert({
    full_name: data.fullName.trim(),
    email: data.email.trim(),
    organization: data.organization.trim() || null,
    project_scope: data.projectScope.trim(),
    location: data.location.trim() || null,
    message: data.message.trim(),
  });

  if (error) {
    return {
      ok: false,
      status: 'error',
      message: `Submission failed: ${error.message}`,
    };
  }

  return {
    ok: true,
    status: 'submitted',
    message: 'Your inquiry has been recorded in Supabase.',
  };
}
