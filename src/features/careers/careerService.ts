import type { CareerApplicationInput } from '@/features/cms/validation';

export interface CareerSubmitResult {
  ok: boolean;
  configured: boolean;
  message: string;
}

/**
 * Persists a validated career application to Neon PostgreSQL via `/api/careers`.
 */
export async function submitCareerApplication(
  input: CareerApplicationInput,
): Promise<CareerSubmitResult> {
  try {
    const response = await fetch('/api/careers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        roleTitle: input.roleTitle.trim(),
        applicantName: input.applicantName.trim(),
        applicantEmail: input.applicantEmail.trim(),
        phone: input.phone.trim() || undefined,
        portfolioUrl: input.portfolioUrl.trim() || undefined,
        coverNote: input.coverNote.trim(),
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
          payload.error ?? 'Unable to record your application right now.',
      };
    }

    return {
      ok: true,
      configured: true,
      message:
        payload.message ??
        'Your application has been recorded in Neon PostgreSQL for review.',
    };
  } catch (err) {
    return {
      ok: false,
      configured: false,
      message: (err as Error).message || 'Network error while submitting application.',
    };
  }
}
