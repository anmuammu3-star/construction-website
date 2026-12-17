import { getAuthenticatedAdmin } from '../_lib/auth.js';
import { getSqlClient, isDatabaseConfigured } from '../_lib/db.js';
import {
  errorResponse,
  jsonResponse,
  normalizeSlug,
  parseJsonBody,
} from '../_lib/http.js';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);
const MAX_UPLOAD_BYTES = 3_500_000;

async function requireAdminOrError(request: Request) {
  if (!isDatabaseConfigured()) {
    return { ok: false as const, response: errorResponse(503, 'Database is not configured.') };
  }
  const admin = await getAuthenticatedAdmin(request);
  if (!admin) {
    return { ok: false as const, response: errorResponse(401, 'Administrator authentication required.') };
  }
  return { ok: true as const, admin };
}

function getResourceAndId(request: Request) {
  const url = new URL(request.url);
  return {
    resource: url.searchParams.get('resource')?.trim() ?? '',
    id: url.searchParams.get('id')?.trim() ?? '',
  };
}

export async function GET(request: Request): Promise<Response> {
  const auth = await requireAdminOrError(request);
  if (!auth.ok) return auth.response;

  const { resource } = getResourceAndId(request);
  const sql = getSqlClient();

  try {
    switch (resource) {
      case 'analytics': {
        const [countsRows, recentInquiriesRows, recentApplicationsRows] = await Promise.all([
          sql.query(`
            SELECT
              (SELECT COUNT(*)::int FROM public.projects) AS projects_total,
              (SELECT COUNT(*)::int FROM public.projects WHERE is_verified = TRUE) AS projects_verified,
              (SELECT COUNT(*)::int FROM public.services WHERE is_published = TRUE) AS services_published,
              (SELECT COUNT(*)::int FROM public.testimonials WHERE is_verified = TRUE) AS testimonials_verified,
              (SELECT COUNT(*)::int FROM public.insights WHERE is_published = TRUE) AS insights_published,
              (SELECT COUNT(*)::int FROM public.inquiries) AS inquiries_total,
              (SELECT COUNT(*)::int FROM public.inquiries WHERE status = 'new') AS inquiries_open,
              (SELECT COUNT(*)::int FROM public.career_applications) AS applications_total,
              (SELECT COUNT(*)::int FROM public.career_applications WHERE status = 'new') AS applications_open
          `),
          sql.query(`SELECT * FROM public.inquiries ORDER BY created_at DESC LIMIT 5`),
          sql.query(`SELECT * FROM public.career_applications ORDER BY created_at DESC LIMIT 5`),
        ]);
        const r = countsRows[0] ?? {};
        return jsonResponse({
          ok: true,
          analytics: {
            projectsTotal: Number(r.projects_total ?? 0),
            projectsVerified: Number(r.projects_verified ?? 0),
            servicesPublished: Number(r.services_published ?? 0),
            testimonialsVerified: Number(r.testimonials_verified ?? 0),
            insightsPublished: Number(r.insights_published ?? 0),
            inquiriesTotal: Number(r.inquiries_total ?? 0),
            inquiriesOpen: Number(r.inquiries_open ?? 0),
            applicationsTotal: Number(r.applications_total ?? 0),
            applicationsOpen: Number(r.applications_open ?? 0),
            recentInquiries: recentInquiriesRows,
            recentApplications: recentApplicationsRows,
          },
        });
      }
      case 'projects': {
        const rows = await sql.query(
          `SELECT * FROM public.projects ORDER BY created_at DESC`,
        );
        return jsonResponse({ ok: true, items: rows });
      }
      case 'services': {
        const rows = await sql.query(
          `SELECT * FROM public.services ORDER BY sort_order ASC, created_at DESC`,
        );
        return jsonResponse({ ok: true, items: rows });
      }
      case 'testimonials': {
        const rows = await sql.query(
          `SELECT * FROM public.testimonials ORDER BY created_at DESC`,
        );
        return jsonResponse({ ok: true, items: rows });
      }
      case 'insights': {
        const rows = await sql.query(
          `SELECT * FROM public.insights ORDER BY created_at DESC`,
        );
        return jsonResponse({ ok: true, items: rows });
      }
      case 'inquiries': {
        const rows = await sql.query(
          `SELECT * FROM public.inquiries ORDER BY created_at DESC`,
        );
        return jsonResponse({ ok: true, items: rows });
      }
      case 'careers': {
        const rows = await sql.query(
          `SELECT * FROM public.career_applications ORDER BY created_at DESC`,
        );
        return jsonResponse({ ok: true, items: rows });
      }
      default:
        return errorResponse(400, 'Unsupported CMS GET resource.');
    }
  } catch (err) {
    console.error(`[api/admin/cms] GET ${resource} failed:`, err);
    return errorResponse(500, 'Unable to read CMS resource from Neon PostgreSQL.');
  }
}

export async function POST(request: Request): Promise<Response> {
  const auth = await requireAdminOrError(request);
  if (!auth.ok) return auth.response;

  const { resource } = getResourceAndId(request);
  const body = await parseJsonBody<Record<string, unknown>>(request);
  if (!body) {
    return errorResponse(400, 'Invalid JSON body.');
  }

  const sql = getSqlClient();

  try {
    switch (resource) {
      case 'projects': {
        const title = String(body.title ?? '').trim();
        const location = String(body.location ?? '').trim();
        const typology = String(body.typology ?? '').trim();
        const slug = normalizeSlug(String(body.slug ?? title));
        if (!title || !location || !typology || !slug) {
          return errorResponse(400, 'Title, slug, location, and typology are required.');
        }
        const rows = await sql.query(
          `INSERT INTO public.projects
             (slug, title, location, completion_year, typology, summary, structural_scope, image_url, image_path, is_featured, is_verified)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
           RETURNING *`,
          [
            slug,
            title,
            location,
            body.completion_year ?? null,
            typology,
            body.summary ?? null,
            body.structural_scope ?? null,
            body.image_url ?? null,
            body.image_path ?? null,
            Boolean(body.is_featured),
            Boolean(body.is_verified),
          ],
        );
        return jsonResponse({ ok: true, item: rows[0] }, { status: 201 });
      }
      case 'services': {
        const title = String(body.title ?? '').trim();
        const code = String(body.code ?? '').trim();
        const slug = normalizeSlug(String(body.slug ?? title));
        const shortSummary = String(body.short_summary ?? '').trim();
        const overview = String(body.overview ?? '').trim();
        if (!title || !code || !slug || !shortSummary || !overview) {
          return errorResponse(400, 'Code, title, slug, short summary, and overview are required.');
        }
        const rows = await sql.query(
          `INSERT INTO public.services
             (slug, code, title, short_summary, overview, deliverables, structural_focus, target_clients, sort_order, is_published)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
           RETURNING *`,
          [
            slug,
            code,
            title,
            shortSummary,
            overview,
            Array.isArray(body.deliverables) ? body.deliverables : [],
            Array.isArray(body.structural_focus) ? body.structural_focus : [],
            String(body.target_clients ?? ''),
            Number(body.sort_order ?? 0),
            body.is_published === undefined ? true : Boolean(body.is_published),
          ],
        );
        return jsonResponse({ ok: true, item: rows[0] }, { status: 201 });
      }
      case 'testimonials': {
        const authorName = String(body.author_name ?? '').trim();
        const authorRole = String(body.author_role ?? '').trim();
        const commissionType = String(body.commission_type ?? '').trim();
        const quote = String(body.quote ?? '').trim();
        if (!authorName || !authorRole || !commissionType || !quote) {
          return errorResponse(400, 'Author name, role, commission type, and quote are required.');
        }
        const rows = await sql.query(
          `INSERT INTO public.testimonials
             (author_name, author_role, commission_type, quote, is_verified, is_published)
           VALUES ($1, $2, $3, $4, $5, $6)
           RETURNING *`,
          [
            authorName,
            authorRole,
            commissionType,
            quote,
            Boolean(body.is_verified),
            Boolean(body.is_published),
          ],
        );
        return jsonResponse({ ok: true, item: rows[0] }, { status: 201 });
      }
      case 'insights': {
        const title = String(body.title ?? '').trim();
        const code = String(body.code ?? '').trim();
        const category = String(body.category ?? '').trim();
        const slug = normalizeSlug(String(body.slug ?? title));
        const excerpt = String(body.excerpt ?? '').trim();
        const articleBody = String(body.body ?? '').trim();
        if (!title || !code || !category || !slug || !excerpt || !articleBody) {
          return errorResponse(400, 'Code, category, title, slug, excerpt, and body are required.');
        }
        const isPublished = Boolean(body.is_published);
        const publishedAt =
          body.published_at ?? (isPublished ? new Date().toISOString() : null);
        const rows = await sql.query(
          `INSERT INTO public.insights
             (slug, code, category, title, excerpt, body, read_time, cover_image_url, is_published, published_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
           RETURNING *`,
          [
            slug,
            code,
            category,
            title,
            excerpt,
            articleBody,
            String(body.read_time ?? '4 MIN'),
            body.cover_image_url ?? null,
            isPublished,
            publishedAt,
          ],
        );
        return jsonResponse({ ok: true, item: rows[0] }, { status: 201 });
      }
      case 'media': {
        const folder = String(body.folder ?? 'projects').replace(/[^a-z0-9_-]/gi, '') || 'projects';
        const fileName = String(body.fileName ?? 'image').slice(0, 120);
        const mimeType = String(body.mimeType ?? '').trim();
        const dataBase64 = String(body.dataBase64 ?? '').trim();

        if (!ALLOWED_MIME_TYPES.has(mimeType)) {
          return errorResponse(400, 'Only JPG, PNG, WebP, or AVIF images are allowed.');
        }
        if (!dataBase64) {
          return errorResponse(400, 'Missing image payload.');
        }

        const buffer = Buffer.from(dataBase64, 'base64');
        if (buffer.byteLength === 0 || buffer.byteLength > MAX_UPLOAD_BYTES) {
          return errorResponse(400, 'Image exceeds maximum serverless upload limit of 3.5 MB.');
        }

        const rows = await sql.query(
          `INSERT INTO public.media_assets (folder, file_name, mime_type, byte_size, data_base64)
           VALUES ($1, $2, $3, $4, $5)
           RETURNING id`,
          [folder, fileName, mimeType, buffer.byteLength, dataBase64],
        );
        const assetId = String(rows[0].id);
        return jsonResponse(
          {
            ok: true,
            path: assetId,
            url: `/api/media?id=${assetId}`,
          },
          { status: 201 },
        );
      }
      default:
        return errorResponse(400, 'Unsupported CMS POST resource.');
    }
  } catch (err) {
    console.error(`[api/admin/cms] POST ${resource} failed:`, err);
    return errorResponse(500, 'Unable to create record in Neon PostgreSQL.');
  }
}

export async function PATCH(request: Request): Promise<Response> {
  const auth = await requireAdminOrError(request);
  if (!auth.ok) return auth.response;

  const { resource, id } = getResourceAndId(request);
  const body = await parseJsonBody<Record<string, unknown>>(request);
  if (!body) {
    return errorResponse(400, 'Invalid JSON body.');
  }

  const sql = getSqlClient();

  try {
    if (resource === 'settings') {
      const rows = await sql.query(
        `UPDATE public.site_settings
         SET company_name = COALESCE($1, company_name),
             tagline = COALESCE($2, tagline),
             established_year = COALESCE($3, established_year),
             verification_notice = COALESCE($4, verification_notice),
             contact_email = $5,
             contact_phone = $6,
             office_address = $7,
             whatsapp_number = $8
         WHERE id = 'default'
         RETURNING *`,
        [
          body.company_name ?? null,
          body.tagline ?? null,
          body.established_year ?? null,
          body.verification_notice ?? null,
          body.contact_email ?? null,
          body.contact_phone ?? null,
          body.office_address ?? null,
          body.whatsapp_number ?? null,
        ],
      );
      return jsonResponse({ ok: true, item: rows[0] });
    }

    if (!UUID_REGEX.test(id)) {
      return errorResponse(400, 'Missing or invalid record identifier.');
    }

    switch (resource) {
      case 'projects': {
        const slug = body.slug ? normalizeSlug(String(body.slug)) : null;
        const rows = await sql.query(
          `UPDATE public.projects
           SET slug = COALESCE($2, slug),
               title = COALESCE($3, title),
               location = COALESCE($4, location),
               completion_year = $5,
               typology = COALESCE($6, typology),
               summary = $7,
               structural_scope = $8,
               image_url = COALESCE($9, image_url),
               image_path = COALESCE($10, image_path),
               is_featured = COALESCE($11, is_featured),
               is_verified = COALESCE($12, is_verified)
           WHERE id = $1
           RETURNING *`,
          [
            id,
            slug,
            body.title ?? null,
            body.location ?? null,
            body.completion_year ?? null,
            body.typology ?? null,
            body.summary ?? null,
            body.structural_scope ?? null,
            body.image_url ?? null,
            body.image_path ?? null,
            body.is_featured ?? null,
            body.is_verified ?? null,
          ],
        );
        return jsonResponse({ ok: true, item: rows[0] });
      }
      case 'services': {
        const slug = body.slug ? normalizeSlug(String(body.slug)) : null;
        const rows = await sql.query(
          `UPDATE public.services
           SET slug = COALESCE($2, slug),
               code = COALESCE($3, code),
               title = COALESCE($4, title),
               short_summary = COALESCE($5, short_summary),
               overview = COALESCE($6, overview),
               deliverables = COALESCE($7, deliverables),
               structural_focus = COALESCE($8, structural_focus),
               target_clients = COALESCE($9, target_clients),
               sort_order = COALESCE($10, sort_order),
               is_published = COALESCE($11, is_published)
           WHERE id = $1
           RETURNING *`,
          [
            id,
            slug,
            body.code ?? null,
            body.title ?? null,
            body.short_summary ?? null,
            body.overview ?? null,
            Array.isArray(body.deliverables) ? body.deliverables : null,
            Array.isArray(body.structural_focus) ? body.structural_focus : null,
            body.target_clients ?? null,
            body.sort_order ?? null,
            body.is_published ?? null,
          ],
        );
        return jsonResponse({ ok: true, item: rows[0] });
      }
      case 'testimonials': {
        const rows = await sql.query(
          `UPDATE public.testimonials
           SET author_name = COALESCE($2, author_name),
               author_role = COALESCE($3, author_role),
               commission_type = COALESCE($4, commission_type),
               quote = COALESCE($5, quote),
               is_verified = COALESCE($6, is_verified),
               is_published = COALESCE($7, is_published)
           WHERE id = $1
           RETURNING *`,
          [
            id,
            body.author_name ?? null,
            body.author_role ?? null,
            body.commission_type ?? null,
            body.quote ?? null,
            body.is_verified ?? null,
            body.is_published ?? null,
          ],
        );
        return jsonResponse({ ok: true, item: rows[0] });
      }
      case 'insights': {
        const slug = body.slug ? normalizeSlug(String(body.slug)) : null;
        const rows = await sql.query(
          `UPDATE public.insights
           SET slug = COALESCE($2, slug),
               code = COALESCE($3, code),
               category = COALESCE($4, category),
               title = COALESCE($5, title),
               excerpt = COALESCE($6, excerpt),
               body = COALESCE($7, body),
               read_time = COALESCE($8, read_time),
               cover_image_url = $9,
               is_published = COALESCE($10, is_published),
               published_at = COALESCE($11, published_at)
           WHERE id = $1
           RETURNING *`,
          [
            id,
            slug,
            body.code ?? null,
            body.category ?? null,
            body.title ?? null,
            body.excerpt ?? null,
            body.body ?? null,
            body.read_time ?? null,
            body.cover_image_url ?? null,
            body.is_published ?? null,
            body.published_at ?? null,
          ],
        );
        return jsonResponse({ ok: true, item: rows[0] });
      }
      case 'inquiries': {
        const status = String(body.status ?? '');
        if (!['new', 'in_review', 'archived'].includes(status)) {
          return errorResponse(400, 'Invalid inquiry status.');
        }
        const rows = await sql.query(
          `UPDATE public.inquiries
           SET status = $2,
               admin_notes = COALESCE($3, admin_notes)
           WHERE id = $1
           RETURNING *`,
          [id, status, body.admin_notes ?? null],
        );
        return jsonResponse({ ok: true, item: rows[0] });
      }
      case 'careers': {
        const status = String(body.status ?? '');
        if (!['new', 'shortlisted', 'archived'].includes(status)) {
          return errorResponse(400, 'Invalid application status.');
        }
        const rows = await sql.query(
          `UPDATE public.career_applications
           SET status = $2
           WHERE id = $1
           RETURNING *`,
          [id, status],
        );
        return jsonResponse({ ok: true, item: rows[0] });
      }
      default:
        return errorResponse(400, 'Unsupported CMS PATCH resource.');
    }
  } catch (err) {
    console.error(`[api/admin/cms] PATCH ${resource} failed:`, err);
    return errorResponse(500, 'Unable to update record in Neon PostgreSQL.');
  }
}

export async function DELETE(request: Request): Promise<Response> {
  const auth = await requireAdminOrError(request);
  if (!auth.ok) return auth.response;

  const { resource, id } = getResourceAndId(request);
  if (!UUID_REGEX.test(id)) {
    return errorResponse(400, 'Missing or invalid record identifier.');
  }

  const sql = getSqlClient();

  try {
    const tableMap: Record<string, string> = {
      projects: 'public.projects',
      services: 'public.services',
      testimonials: 'public.testimonials',
      insights: 'public.insights',
      inquiries: 'public.inquiries',
      careers: 'public.career_applications',
      media: 'public.media_assets',
    };

    const tableName = tableMap[resource];
    if (!tableName) {
      return errorResponse(400, 'Unsupported CMS DELETE resource.');
    }

    await sql.query(`DELETE FROM ${tableName} WHERE id = $1`, [id]);
    return jsonResponse({ ok: true });
  } catch (err) {
    console.error(`[api/admin/cms] DELETE ${resource} failed:`, err);
    return errorResponse(500, 'Unable to delete record from Neon PostgreSQL.');
  }
}
