import { getSupabaseClient } from '@/lib/supabase/client';
import type { Database } from '@/lib/supabase/types';

export type ProjectRecord = Database['public']['Tables']['projects']['Row'];

export interface ProjectCatalogResult {
  projects: ProjectRecord[];
  source: 'supabase' | 'unconfigured';
  errorMessage?: string;
}

/**
 * Fetches verified project records from Supabase when configured.
 * Never fabricates demo portfolio projects or fake metrics when unconfigured.
 */
export async function fetchVerifiedProjects(): Promise<ProjectCatalogResult> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      projects: [],
      source: 'unconfigured',
    };
  }

  const { data, error } = await client
    .from('projects')
    .select('*')
    .eq('is_verified', true)
    .order('completion_year', { ascending: false });

  if (error) {
    return {
      projects: [],
      source: 'supabase',
      errorMessage: error.message,
    };
  }

  return {
    projects: data ?? [],
    source: 'supabase',
  };
}
