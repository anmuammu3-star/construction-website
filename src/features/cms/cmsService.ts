import type {
  ApplicationStatus,
  Database,
  InquiryStatus,
} from '@/lib/supabase/types';

export type ProjectRow = Database['public']['Tables']['projects']['Row'];
export type ProjectInsert = Database['public']['Tables']['projects']['Insert'];
export type ProjectUpdate = Database['public']['Tables']['projects']['Update'];

export type ServiceRow = Database['public']['Tables']['services']['Row'];
export type ServiceInsert = Database['public']['Tables']['services']['Insert'];
export type ServiceUpdate = Database['public']['Tables']['services']['Update'];

export type TestimonialRow = Database['public']['Tables']['testimonials']['Row'];
export type TestimonialInsert = Database['public']['Tables']['testimonials']['Insert'];
export type TestimonialUpdate = Database['public']['Tables']['testimonials']['Update'];

export type InsightRow = Database['public']['Tables']['insights']['Row'];
export type InsightInsert = Database['public']['Tables']['insights']['Insert'];
export type InsightUpdate = Database['public']['Tables']['insights']['Update'];

export type InquiryRow = Database['public']['Tables']['inquiries']['Row'];
export type CareerApplicationRow = Database['public']['Tables']['career_applications']['Row'];
export type SiteSettingsRow = Database['public']['Tables']['site_settings']['Row'];
export type SiteSettingsUpdate = Database['public']['Tables']['site_settings']['Update'];

export interface AdminAnalyticsSummary {
  projectsTotal: number;
  projectsVerified: number;
  servicesPublished: number;
  testimonialsVerified: number;
  insightsPublished: number;
  inquiriesOpen: number;
  inquiriesTotal: number;
  applicationsOpen: number;
  applicationsTotal: number;
  recentInquiries: InquiryRow[];
  recentApplications: CareerApplicationRow[];
}

async function cmsRequest<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(url, {
    credentials: 'include',
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options.headers ?? {}),
    },
  });

  const payload = (await response.json()) as T & { ok?: boolean; error?: string };
  if (!response.ok || payload.ok === false) {
    throw new Error(payload.error ?? `CMS API request failed (${response.status}).`);
  }
  return payload;
}

/**
 * Fetches live database record counts and recent submissions from Neon PostgreSQL.
 */
export async function fetchAdminAnalytics(): Promise<AdminAnalyticsSummary> {
  const res = await cmsRequest<{ analytics: AdminAnalyticsSummary }>(
    '/api/admin/cms?resource=analytics',
    { method: 'GET' },
  );
  return res.analytics;
}

/* ---------------- PROJECTS ---------------- */

export async function listAllProjects(): Promise<ProjectRow[]> {
  const res = await cmsRequest<{ items: ProjectRow[] }>(
    '/api/admin/cms?resource=projects',
    { method: 'GET' },
  );
  return res.items;
}

export async function createProject(payload: ProjectInsert): Promise<ProjectRow> {
  const res = await cmsRequest<{ item: ProjectRow }>(
    '/api/admin/cms?resource=projects',
    { method: 'POST', body: JSON.stringify(payload) },
  );
  return res.item;
}

export async function updateProject(id: string, payload: ProjectUpdate): Promise<ProjectRow> {
  const res = await cmsRequest<{ item: ProjectRow }>(
    `/api/admin/cms?resource=projects&id=${encodeURIComponent(id)}`,
    { method: 'PATCH', body: JSON.stringify(payload) },
  );
  return res.item;
}

export async function deleteProject(id: string): Promise<void> {
  await cmsRequest(`/api/admin/cms?resource=projects&id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

/* ---------------- SERVICES ---------------- */

export async function listAllServices(): Promise<ServiceRow[]> {
  const res = await cmsRequest<{ items: ServiceRow[] }>(
    '/api/admin/cms?resource=services',
    { method: 'GET' },
  );
  return res.items;
}

export async function createService(payload: ServiceInsert): Promise<ServiceRow> {
  const res = await cmsRequest<{ item: ServiceRow }>(
    '/api/admin/cms?resource=services',
    { method: 'POST', body: JSON.stringify(payload) },
  );
  return res.item;
}

export async function updateService(id: string, payload: ServiceUpdate): Promise<ServiceRow> {
  const res = await cmsRequest<{ item: ServiceRow }>(
    `/api/admin/cms?resource=services&id=${encodeURIComponent(id)}`,
    { method: 'PATCH', body: JSON.stringify(payload) },
  );
  return res.item;
}

export async function deleteService(id: string): Promise<void> {
  await cmsRequest(`/api/admin/cms?resource=services&id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

/* ---------------- TESTIMONIALS ---------------- */

export async function listAllTestimonials(): Promise<TestimonialRow[]> {
  const res = await cmsRequest<{ items: TestimonialRow[] }>(
    '/api/admin/cms?resource=testimonials',
    { method: 'GET' },
  );
  return res.items;
}

export async function createTestimonial(
  payload: TestimonialInsert,
): Promise<TestimonialRow> {
  const res = await cmsRequest<{ item: TestimonialRow }>(
    '/api/admin/cms?resource=testimonials',
    { method: 'POST', body: JSON.stringify(payload) },
  );
  return res.item;
}

export async function updateTestimonial(
  id: string,
  payload: TestimonialUpdate,
): Promise<TestimonialRow> {
  const res = await cmsRequest<{ item: TestimonialRow }>(
    `/api/admin/cms?resource=testimonials&id=${encodeURIComponent(id)}`,
    { method: 'PATCH', body: JSON.stringify(payload) },
  );
  return res.item;
}

export async function deleteTestimonial(id: string): Promise<void> {
  await cmsRequest(`/api/admin/cms?resource=testimonials&id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

/* ---------------- INSIGHTS ---------------- */

export async function listAllInsights(): Promise<InsightRow[]> {
  const res = await cmsRequest<{ items: InsightRow[] }>(
    '/api/admin/cms?resource=insights',
    { method: 'GET' },
  );
  return res.items;
}

export async function createInsight(payload: InsightInsert): Promise<InsightRow> {
  const res = await cmsRequest<{ item: InsightRow }>(
    '/api/admin/cms?resource=insights',
    { method: 'POST', body: JSON.stringify(payload) },
  );
  return res.item;
}

export async function updateInsight(id: string, payload: InsightUpdate): Promise<InsightRow> {
  const res = await cmsRequest<{ item: InsightRow }>(
    `/api/admin/cms?resource=insights&id=${encodeURIComponent(id)}`,
    { method: 'PATCH', body: JSON.stringify(payload) },
  );
  return res.item;
}

export async function deleteInsight(id: string): Promise<void> {
  await cmsRequest(`/api/admin/cms?resource=insights&id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

/* ---------------- INQUIRIES ---------------- */

export async function listAllInquiries(): Promise<InquiryRow[]> {
  const res = await cmsRequest<{ items: InquiryRow[] }>(
    '/api/admin/cms?resource=inquiries',
    { method: 'GET' },
  );
  return res.items;
}

export async function updateInquiry(
  id: string,
  status: InquiryStatus,
  adminNotes: string | null,
): Promise<InquiryRow> {
  const res = await cmsRequest<{ item: InquiryRow }>(
    `/api/admin/cms?resource=inquiries&id=${encodeURIComponent(id)}`,
    { method: 'PATCH', body: JSON.stringify({ status, admin_notes: adminNotes }) },
  );
  return res.item;
}

export async function deleteInquiry(id: string): Promise<void> {
  await cmsRequest(`/api/admin/cms?resource=inquiries&id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

/* ---------------- CAREER APPLICATIONS ---------------- */

export async function listAllCareerApplications(): Promise<CareerApplicationRow[]> {
  const res = await cmsRequest<{ items: CareerApplicationRow[] }>(
    '/api/admin/cms?resource=careers',
    { method: 'GET' },
  );
  return res.items;
}

export async function updateCareerApplicationStatus(
  id: string,
  status: ApplicationStatus,
): Promise<CareerApplicationRow> {
  const res = await cmsRequest<{ item: CareerApplicationRow }>(
    `/api/admin/cms?resource=careers&id=${encodeURIComponent(id)}`,
    { method: 'PATCH', body: JSON.stringify({ status }) },
  );
  return res.item;
}

export async function deleteCareerApplication(id: string): Promise<void> {
  await cmsRequest(`/api/admin/cms?resource=careers&id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

/* ---------------- SITE SETTINGS ---------------- */

export async function fetchSiteSettings(): Promise<SiteSettingsRow | null> {
  try {
    const response = await fetch('/api/settings', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as {
      ok?: boolean;
      configured?: boolean;
      settings?: SiteSettingsRow | null;
    };
    return payload.settings ?? null;
  } catch {
    return null;
  }
}

export async function updateSiteSettings(
  payload: SiteSettingsUpdate,
): Promise<SiteSettingsRow> {
  const res = await cmsRequest<{ item: SiteSettingsRow }>(
    '/api/admin/cms?resource=settings',
    { method: 'PATCH', body: JSON.stringify(payload) },
  );
  return res.item;
}
