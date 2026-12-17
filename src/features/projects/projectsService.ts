import type { Database } from '@/lib/supabase/types';

export type ProjectRecord = Database['public']['Tables']['projects']['Row'];

export interface ProjectCatalogResult {
  source: 'neon' | 'supabase' | 'unconfigured';
  projects: ProjectRecord[];
  errorMessage?: string;
}

/**
 * Queries verified projects via the Vercel Serverless Neon PostgreSQL endpoint (`/api/projects`).
 */
export async function fetchVerifiedProjects(): Promise<ProjectCatalogResult> {
  try {
    const response = await fetch('/api/projects', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    const payload = (await response.json()) as {
      ok?: boolean;
      source?: 'neon' | 'unconfigured';
      projects?: ProjectRecord[];
      error?: string;
    };

    if (!response.ok || !payload.ok) {
      return {
        source: 'unconfigured',
        projects: [],
        errorMessage: payload.error ?? 'Unable to query verified projects.',
      };
    }

    return {
      source: payload.source ?? 'neon',
      projects: payload.projects ?? [],
    };
  } catch (err) {
    return {
      source: 'unconfigured',
      projects: [],
      errorMessage: (err as Error).message,
    };
  }
}
