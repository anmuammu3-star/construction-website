import { getSqlClient, isDatabaseConfigured } from './_lib/db.js';
import { jsonResponse, errorResponse } from './_lib/http.js';

export async function GET(): Promise<Response> {
  if (!isDatabaseConfigured()) {
    return jsonResponse({ ok: true, source: 'unconfigured', projects: [] });
  }

  try {
    const sql = getSqlClient();
    const rows = await sql.query(
      `SELECT id, slug, title, location, completion_year, typology,
              summary, structural_scope, image_url, image_path,
              is_featured, is_verified, created_at, updated_at
       FROM public.projects
       WHERE is_verified = TRUE
       ORDER BY is_featured DESC, created_at DESC`,
    );
    return jsonResponse({
      ok: true,
      source: 'neon',
      projects: rows,
    });
  } catch (err) {
    console.error('[api/projects] GET failed:', err);
    return errorResponse(500, 'Unable to query verified projects from Neon PostgreSQL.');
  }
}
