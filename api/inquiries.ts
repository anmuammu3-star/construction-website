import { getSqlClient, isDatabaseConfigured } from './_lib/db.js';
import { jsonResponse, errorResponse, parseJsonBody, isValidEmail } from './_lib/http.js';

interface InquiryPayload {
  fullName?: string;
  email?: string;
  organization?: string;
  projectScope?: string;
  location?: string;
  message?: string;
}

export async function POST(request: Request): Promise<Response> {
  if (!isDatabaseConfigured()) {
    return errorResponse(503, 'Database connection is not configured on the server.');
  }

  const body = await parseJsonBody<InquiryPayload>(request);
  if (!body) {
    return errorResponse(400, 'Invalid JSON request payload.');
  }

  const fullName = body.fullName?.trim() ?? '';
  const email = body.email?.trim() ?? '';
  const organization = body.organization?.trim() || null;
  const projectScope = body.projectScope?.trim() ?? '';
  const location = body.location?.trim() || null;
  const message = body.message?.trim() ?? '';

  if (fullName.length < 2) {
    return errorResponse(400, 'Please provide your full name.');
  }
  if (!isValidEmail(email)) {
    return errorResponse(400, 'Please provide a valid email address.');
  }
  if (projectScope.length < 2) {
    return errorResponse(400, 'Please select a project typology or scope.');
  }
  if (message.length < 15) {
    return errorResponse(400, 'Please share a brief overview (at least 15 characters).');
  }

  try {
    const sql = getSqlClient();
    const rows = await sql.query(
      `INSERT INTO public.inquiries
         (full_name, email, organization, project_scope, location, message)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, created_at`,
      [fullName, email, organization, projectScope, location, message],
    );
    return jsonResponse(
      {
        ok: true,
        id: rows[0]?.id ?? null,
        message: 'Your inquiry has been recorded in Neon PostgreSQL for Sakric Construction review.',
      },
      { status: 201 },
    );
  } catch (err) {
    console.error('[api/inquiries] POST failed:', err);
    return errorResponse(500, 'Unable to record your inquiry right now.');
  }
}
