import { getSqlClient, isDatabaseConfigured } from './_lib/db.js';
import { errorResponse } from './_lib/http.js';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(request: Request): Promise<Response> {
  if (!isDatabaseConfigured()) {
    return errorResponse(503, 'Database not configured.');
  }

  const url = new URL(request.url);
  const id = url.searchParams.get('id')?.trim() ?? '';
  if (!UUID_REGEX.test(id)) {
    return errorResponse(400, 'Invalid media asset identifier.');
  }

  try {
    const sql = getSqlClient();
    const rows = await sql.query(
      `SELECT mime_type, data_base64
       FROM public.media_assets
       WHERE id = $1
       LIMIT 1`,
      [id],
    );

    const row = rows[0] as { mime_type: string; data_base64: string } | undefined;
    if (!row) {
      return errorResponse(404, 'Media asset not found.');
    }

    const buffer = Buffer.from(row.data_base64, 'base64');
    return new Response(buffer, {
      status: 200,
      headers: {
        'Content-Type': row.mime_type,
        'Content-Length': String(buffer.byteLength),
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (err) {
    console.error('[api/media] GET failed:', err);
    return errorResponse(500, 'Unable to retrieve media asset.');
  }
}
