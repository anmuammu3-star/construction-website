import { getSqlClient, isDatabaseConfigured } from './_lib/db.js';
import { jsonResponse, errorResponse } from './_lib/http.js';

export async function GET(): Promise<Response> {
  if (!isDatabaseConfigured()) {
    return jsonResponse({ ok: true, configured: false, settings: null });
  }

  try {
    const sql = getSqlClient();
    const rows = await sql.query(
      `SELECT id, company_name, tagline, established_year, verification_notice,
              contact_email, contact_phone, office_address, whatsapp_number, updated_at
       FROM public.site_settings
       WHERE id = 'default'
       LIMIT 1`,
    );
    return jsonResponse({
      ok: true,
      configured: true,
      settings: rows[0] ?? null,
    });
  } catch (err) {
    console.error('[api/settings] GET failed:', err);
    return errorResponse(500, 'Unable to read site settings from Neon PostgreSQL.');
  }
}
