import { getSqlClient, isDatabaseConfigured } from './_lib/db.js';
import { jsonResponse, errorResponse, parseJsonBody, isValidEmail } from './_lib/http.js';

interface CareerPayload {
  roleTitle?: string;
  applicantName?: string;
  applicantEmail?: string;
  phone?: string;
  portfolioUrl?: string;
  coverNote?: string;
}

export async function POST(request: Request): Promise<Response> {
  if (!isDatabaseConfigured()) {
    return errorResponse(503, 'Database connection is not configured on the server.');
  }

  const body = await parseJsonBody<CareerPayload>(request);
  if (!body) {
    return errorResponse(400, 'Invalid JSON request payload.');
  }

  const roleTitle = body.roleTitle?.trim() ?? '';
  const applicantName = body.applicantName?.trim() ?? '';
  const applicantEmail = body.applicantEmail?.trim() ?? '';
  const phone = body.phone?.trim() || null;
  const portfolioUrl = body.portfolioUrl?.trim() || null;
  const coverNote = body.coverNote?.trim() ?? '';

  if (roleTitle.length < 2) {
    return errorResponse(400, 'Please select a role title.');
  }
  if (applicantName.length < 2) {
    return errorResponse(400, 'Please provide your full name.');
  }
  if (!isValidEmail(applicantEmail)) {
    return errorResponse(400, 'Please provide a valid email address.');
  }
  if (coverNote.length < 15) {
    return errorResponse(400, 'Please share a brief note or experience summary.');
  }

  try {
    const sql = getSqlClient();
    const rows = await sql.query(
      `INSERT INTO public.career_applications
         (role_title, applicant_name, applicant_email, phone, portfolio_url, cover_note)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, created_at`,
      [roleTitle, applicantName, applicantEmail, phone, portfolioUrl, coverNote],
    );
    return jsonResponse(
      {
        ok: true,
        id: rows[0]?.id ?? null,
        message: 'Your application has been recorded in Neon PostgreSQL for review.',
      },
      { status: 201 },
    );
  } catch (err) {
    console.error('[api/careers] POST failed:', err);
    return errorResponse(500, 'Unable to record your career application right now.');
  }
}
