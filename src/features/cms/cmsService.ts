import { getSupabaseClient } from '@/lib/supabase/client';
import type {
  ApplicationStatus,
  Database,
  InquiryStatus,
} from '@/lib/supabase/types';

export type ProjectRow = Database['public']['Tables']['projects']['Row'];
export type ServiceRow = Database['public']['Tables']['services']['Row'];
export type TestimonialRow = Database['public']['Tables']['testimonials']['Row'];
export type InsightRow = Database['public']['Tables']['insights']['Row'];
export type InquiryRow = Database['public']['Tables']['inquiries']['Row'];
export type CareerApplicationRow = Database['public']['Tables']['career_applications']['Row'];
export type SiteSettingsRow = Database['public']['Tables']['site_settings']['Row'];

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

function requireClient() {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error('Supabase credentials are not configured.');
  }
  return client;
}

/**
 * Fetches live PostgreSQL row counts and recent activity — zero fabricated metrics.
 */
export async function fetchAdminAnalytics(): Promise<AdminAnalyticsSummary> {
  const client = requireClient();

  const [
    projectsRes,
    servicesRes,
    testimonialsRes,
    insightsRes,
    inquiriesRes,
    applicationsRes,
  ] = await Promise.all([
    client.from('projects').select('id, is_verified'),
    client.from('services').select('id, is_published'),
    client.from('testimonials').select('id, is_verified, is_published'),
    client.from('insights').select('id, is_published'),
    client.from('inquiries').select('*').order('created_at', { ascending: false }),
    client.from('career_applications').select('*').order('created_at', { ascending: false }),
  ]);

  const errors = [
    projectsRes.error,
    servicesRes.error,
    testimonialsRes.error,
    insightsRes.error,
    inquiriesRes.error,
    applicationsRes.error,
  ].filter(Boolean);

  if (errors.length > 0) {
    throw new Error(errors[0]?.message ?? 'Failed to load analytics from PostgreSQL.');
  }

  const projects = projectsRes.data ?? [];
  const services = servicesRes.data ?? [];
  const testimonials = testimonialsRes.data ?? [];
  const insights = insightsRes.data ?? [];
  const inquiries = inquiriesRes.data ?? [];
  const applications = applicationsRes.data ?? [];

  return {
    projectsTotal: projects.length,
    projectsVerified: projects.filter((p) => p.is_verified).length,
    servicesPublished: services.filter((s) => s.is_published).length,
    testimonialsVerified: testimonials.filter((t) => t.is_verified && t.is_published).length,
    insightsPublished: insights.filter((i) => i.is_published).length,
    inquiriesOpen: inquiries.filter((i) => i.status !== 'archived').length,
    inquiriesTotal: inquiries.length,
    applicationsOpen: applications.filter((a) => a.status !== 'archived').length,
    applicationsTotal: applications.length,
    recentInquiries: inquiries.slice(0, 5),
    recentApplications: applications.slice(0, 5),
  };
}

// =====================================================================
// PROJECTS CRUD
// =====================================================================

export async function listAllProjects(): Promise<ProjectRow[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createProject(
  payload: Database['public']['Tables']['projects']['Insert'],
): Promise<ProjectRow> {
  const client = requireClient();
  const { data, error } = await client.from('projects').insert(payload).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateProject(
  id: string,
  payload: Database['public']['Tables']['projects']['Update'],
): Promise<ProjectRow> {
  const client = requireClient();
  const { data, error } = await client
    .from('projects')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteProject(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('projects').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// =====================================================================
// SERVICES CRUD
// =====================================================================

export async function listAllServices(): Promise<ServiceRow[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createService(
  payload: Database['public']['Tables']['services']['Insert'],
): Promise<ServiceRow> {
  const client = requireClient();
  const { data, error } = await client.from('services').insert(payload).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateService(
  id: string,
  payload: Database['public']['Tables']['services']['Update'],
): Promise<ServiceRow> {
  const client = requireClient();
  const { data, error } = await client
    .from('services')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteService(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('services').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// =====================================================================
// TESTIMONIALS CRUD
// =====================================================================

export async function listAllTestimonials(): Promise<TestimonialRow[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createTestimonial(
  payload: Database['public']['Tables']['testimonials']['Insert'],
): Promise<TestimonialRow> {
  const client = requireClient();
  const { data, error } = await client.from('testimonials').insert(payload).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateTestimonial(
  id: string,
  payload: Database['public']['Tables']['testimonials']['Update'],
): Promise<TestimonialRow> {
  const client = requireClient();
  const { data, error } = await client
    .from('testimonials')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteTestimonial(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('testimonials').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// =====================================================================
// INSIGHTS / BLOG CRUD
// =====================================================================

export async function listAllInsights(): Promise<InsightRow[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('insights')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createInsight(
  payload: Database['public']['Tables']['insights']['Insert'],
): Promise<InsightRow> {
  const client = requireClient();
  const { data, error } = await client.from('insights').insert(payload).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateInsight(
  id: string,
  payload: Database['public']['Tables']['insights']['Update'],
): Promise<InsightRow> {
  const client = requireClient();
  const { data, error } = await client
    .from('insights')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteInsight(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('insights').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// =====================================================================
// INQUIRIES MANAGEMENT
// =====================================================================

export async function listAllInquiries(): Promise<InquiryRow[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function updateInquiry(
  id: string,
  status: InquiryStatus,
  adminNotes: string | null,
): Promise<InquiryRow> {
  const client = requireClient();
  const { data, error } = await client
    .from('inquiries')
    .update({ status, admin_notes: adminNotes })
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteInquiry(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('inquiries').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// =====================================================================
// CAREER APPLICATIONS MANAGEMENT
// =====================================================================

export async function listAllCareerApplications(): Promise<CareerApplicationRow[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('career_applications')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function updateCareerApplicationStatus(
  id: string,
  status: ApplicationStatus,
): Promise<CareerApplicationRow> {
  const client = requireClient();
  const { data, error } = await client
    .from('career_applications')
    .update({ status })
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteCareerApplication(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('career_applications').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// =====================================================================
// SITE SETTINGS & CONTACT CONTENT
// =====================================================================

export async function fetchSiteSettings(): Promise<SiteSettingsRow | null> {
  const client = getSupabaseClient();
  if (!client) return null;
  const { data, error } = await client
    .from('site_settings')
    .select('*')
    .eq('id', 'default')
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateSiteSettings(
  payload: Database['public']['Tables']['site_settings']['Update'],
): Promise<SiteSettingsRow> {
  const client = requireClient();
  const { data, error } = await client
    .from('site_settings')
    .update(payload)
    .eq('id', 'default')
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}
