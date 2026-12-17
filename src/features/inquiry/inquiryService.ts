export interface InquiryFormData {
  fullName: string;
  email: string;
  organization: string;
  projectScope: string;
  location: string;
  message: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  email?: string;
  projectScope?: string;
  message?: string;
}

export interface InquirySubmitResult {
  ok: boolean;
  configured: boolean;
  message: string;
}

export const PROJECT_SCOPES = [
  'Commercial & Institutional Building',
  'Private Architectural Residence',
  'Structural Engineering & Retrofitting',
  'Turnkey Design & Build',
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiryForm(data: InquiryFormData): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!data.projectScope.trim()) {
    errors.projectScope = 'Please select a project typology or scope.';
  }

  if (!data.message.trim() || data.message.trim().length < 15) {
    errors.message =
      'Please share a brief overview of your site, timeline, and structural goals (min 15 characters).';
  }

  return errors;
}

/**
 * Persists a validated client inquiry into Neon PostgreSQL via `/api/inquiries`.
 */
export async function submitInquiry(data: InquiryFormData): Promise<InquirySubmitResult> {
  try {
    const response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        fullName: data.fullName.trim(),
        email: data.email.trim(),
        organization: data.organization.trim() || undefined,
        projectScope: data.projectScope.trim(),
        location: data.location.trim() || undefined,
        message: data.message.trim(),
      }),
    });

    const payload = (await response.json()) as {
      ok?: boolean;
      message?: string;
      error?: string;
    };

    if (!response.ok || !payload.ok) {
      return {
        ok: false,
        configured: response.status !== 503,
        message:
          payload.error ?? 'Unable to record your inquiry right now. Please try again.',
      };
    }

    return {
      ok: true,
      configured: true,
      message:
        payload.message ??
        'Your inquiry has been recorded in Neon PostgreSQL for Sakric Construction review.',
    };
  } catch (err) {
    return {
      ok: false,
      configured: false,
      message: (err as Error).message || 'Network error while submitting inquiry.',
    };
  }
}
