-- SAKRIC CONSTRUCTION — PostgreSQL CMS Schema & Row Level Security Policies
-- Run this migration in the Supabase SQL Editor or via `supabase db push`.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Admin Allowlist Table (maps Supabase Auth users to CMS privileges)
CREATE TABLE IF NOT EXISTS public.admin_profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'editor')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Security-definer helper for RLS checks without recursive table lookup overhead
CREATE OR REPLACE FUNCTION public.is_sakric_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_profiles
    WHERE user_id = auth.uid()
      AND is_active = true
  );
$$;

REVOKE ALL ON FUNCTION public.is_sakric_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_sakric_admin() TO anon, authenticated;

-- 2. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  completion_year INTEGER CHECK (completion_year IS NULL OR (completion_year >= 1950 AND completion_year <= 2100)),
  typology TEXT NOT NULL,
  summary TEXT,
  structural_scope TEXT,
  image_url TEXT,
  image_path TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Services Table
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  short_summary TEXT NOT NULL,
  overview TEXT NOT NULL,
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  structural_focus JSONB NOT NULL DEFAULT '[]'::jsonb,
  target_clients TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Testimonials Table
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL,
  commission_type TEXT NOT NULL,
  quote TEXT NOT NULL,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Insights / Blog Articles Table
CREATE TABLE IF NOT EXISTS public.insights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  code TEXT NOT NULL,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  body TEXT NOT NULL,
  read_time TEXT NOT NULL DEFAULT '4 min read',
  cover_image_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Client Enquiries Table
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  organization TEXT,
  project_scope TEXT NOT NULL,
  location TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_review', 'archived')),
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Career Applications Table
CREATE TABLE IF NOT EXISTS public.career_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role_title TEXT NOT NULL,
  applicant_name TEXT NOT NULL,
  applicant_email TEXT NOT NULL,
  phone TEXT,
  portfolio_url TEXT,
  cover_note TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'shortlisted', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 8. Website Content & Contact Settings (single-row configuration)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'default' CHECK (id = 'default'),
  company_name TEXT NOT NULL DEFAULT 'SAKRIC CONSTRUCTION',
  tagline TEXT NOT NULL DEFAULT 'Structural clarity, disciplined residential engineering, and built longevity.',
  established_year INTEGER NOT NULL DEFAULT 2013,
  verification_notice TEXT NOT NULL DEFAULT 'Temporary brand identity & foundation content since 2013 — demo specification, subject to client verification.',
  contact_email TEXT,
  contact_phone TEXT,
  office_address TEXT,
  whatsapp_number TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.site_settings (id) VALUES ('default') ON CONFLICT (id) DO NOTHING;

-- Updated-at trigger helper
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_projects_updated ON public.projects;
CREATE TRIGGER trg_projects_updated BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_services_updated ON public.services;
CREATE TRIGGER trg_services_updated BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_insights_updated ON public.insights;
CREATE TRIGGER trg_insights_updated BEFORE UPDATE ON public.insights
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_site_settings_updated ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- =====================================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================================

ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.career_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- admin_profiles: users can inspect only their own row
CREATE POLICY "Admins read own profile"
  ON public.admin_profiles FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- projects: public sees verified only; admins full access
CREATE POLICY "Public reads verified projects"
  ON public.projects FOR SELECT
  TO anon, authenticated
  USING (is_verified = true OR public.is_sakric_admin());

CREATE POLICY "Admins insert projects"
  ON public.projects FOR INSERT
  TO authenticated
  WITH CHECK (public.is_sakric_admin());

CREATE POLICY "Admins update projects"
  ON public.projects FOR UPDATE
  TO authenticated
  USING (public.is_sakric_admin())
  WITH CHECK (public.is_sakric_admin());

CREATE POLICY "Admins delete projects"
  ON public.projects FOR DELETE
  TO authenticated
  USING (public.is_sakric_admin());

-- services: public sees published only; admins full access
CREATE POLICY "Public reads published services"
  ON public.services FOR SELECT
  TO anon, authenticated
  USING (is_published = true OR public.is_sakric_admin());

CREATE POLICY "Admins manage services"
  ON public.services FOR ALL
  TO authenticated
  USING (public.is_sakric_admin())
  WITH CHECK (public.is_sakric_admin());

-- testimonials: public sees verified & published only; admins full access
CREATE POLICY "Public reads verified testimonials"
  ON public.testimonials FOR SELECT
  TO anon, authenticated
  USING ((is_verified = true AND is_published = true) OR public.is_sakric_admin());

CREATE POLICY "Admins manage testimonials"
  ON public.testimonials FOR ALL
  TO authenticated
  USING (public.is_sakric_admin())
  WITH CHECK (public.is_sakric_admin());

-- insights: public sees published only; admins full access
CREATE POLICY "Public reads published insights"
  ON public.insights FOR SELECT
  TO anon, authenticated
  USING (is_published = true OR public.is_sakric_admin());

CREATE POLICY "Admins manage insights"
  ON public.insights FOR ALL
  TO authenticated
  USING (public.is_sakric_admin())
  WITH CHECK (public.is_sakric_admin());

-- inquiries: public may insert new inquiries only; only admins can read/update/delete
CREATE POLICY "Public submits new inquiries"
  ON public.inquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'new'
    AND admin_notes IS NULL
    AND char_length(trim(full_name)) >= 2
    AND char_length(trim(message)) >= 20
  );

CREATE POLICY "Admins read inquiries"
  ON public.inquiries FOR SELECT
  TO authenticated
  USING (public.is_sakric_admin());

CREATE POLICY "Admins update inquiries"
  ON public.inquiries FOR UPDATE
  TO authenticated
  USING (public.is_sakric_admin())
  WITH CHECK (public.is_sakric_admin());

CREATE POLICY "Admins delete inquiries"
  ON public.inquiries FOR DELETE
  TO authenticated
  USING (public.is_sakric_admin());

-- career_applications: public may insert new applications only; only admins can read/update/delete
CREATE POLICY "Public submits career applications"
  ON public.career_applications FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'new'
    AND char_length(trim(applicant_name)) >= 2
    AND char_length(trim(cover_note)) >= 20
  );

CREATE POLICY "Admins read career applications"
  ON public.career_applications FOR SELECT
  TO authenticated
  USING (public.is_sakric_admin());

CREATE POLICY "Admins update career applications"
  ON public.career_applications FOR UPDATE
  TO authenticated
  USING (public.is_sakric_admin())
  WITH CHECK (public.is_sakric_admin());

CREATE POLICY "Admins delete career applications"
  ON public.career_applications FOR DELETE
  TO authenticated
  USING (public.is_sakric_admin());

-- site_settings: public read-only; admins can update
CREATE POLICY "Public reads site settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins update site settings"
  ON public.site_settings FOR UPDATE
  TO authenticated
  USING (public.is_sakric_admin())
  WITH CHECK (public.is_sakric_admin());
