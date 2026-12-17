-- =============================================================================
-- SAKRIC CONSTRUCTION — Neon PostgreSQL Schema (Vercel Serverless API)
-- Mirrors public/CMS data contracts cleanly without external auth vendor lock-in.
-- =============================================================================

create extension if not exists pgcrypto;

-- 1. Administrator Accounts (scrypt password hashes verified server-side)
create table if not exists public.admin_accounts (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null,
  role text not null default 'admin' check (role in ('admin', 'editor')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Verified Construction Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  location text not null,
  completion_year integer,
  typology text not null,
  summary text,
  structural_scope text,
  image_url text,
  image_path text,
  is_featured boolean not null default false,
  is_verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Construction Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  code text not null,
  title text not null,
  short_summary text not null,
  overview text not null,
  deliverables text[] not null default '{}',
  structural_focus text[] not null default '{}',
  target_clients text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Client Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_role text not null,
  commission_type text not null,
  quote text not null,
  is_verified boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. Insights & Editorial Articles
create table if not exists public.insights (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  code text not null,
  category text not null,
  title text not null,
  excerpt text not null,
  body text not null,
  read_time text not null default '4 MIN',
  cover_image_url text,
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Client Enquiries (Project Briefs)
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  organization text,
  project_scope text not null,
  location text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'in_review', 'archived')),
  admin_notes text,
  created_at timestamptz not null default now()
);

-- 7. Career Applications
create table if not exists public.career_applications (
  id uuid primary key default gen_random_uuid(),
  role_title text not null,
  applicant_name text not null,
  applicant_email text not null,
  phone text,
  portfolio_url text,
  cover_note text not null,
  status text not null default 'new' check (status in ('new', 'shortlisted', 'archived')),
  created_at timestamptz not null default now()
);

-- 8. Website Global Settings & Contact Details (Singleton row 'default')
create table if not exists public.site_settings (
  id text primary key default 'default',
  company_name text not null default 'SAKRIC CONSTRUCTION',
  tagline text not null default 'Engineering Enduring Architectural Forms.',
  established_year integer not null default 2013,
  verification_notice text not null default 'Since 2013 (demo content, subject to client verification).',
  contact_email text,
  contact_phone text,
  office_address text,
  whatsapp_number text,
  updated_at timestamptz not null default now()
);

-- 9. Uploaded Media Assets (served via /api/media?id=<uuid>)
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  folder text not null default 'projects',
  file_name text not null,
  mime_type text not null,
  byte_size integer not null,
  data_base64 text not null,
  created_at timestamptz not null default now()
);

-- Seed default settings row if absent
insert into public.site_settings (id)
values ('default')
on conflict (id) do nothing;

-- Updated_at trigger helper
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at
  before update on public.services
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_insights_updated_at on public.insights;
create trigger trg_insights_updated_at
  before update on public.insights
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.touch_updated_at();

-- Indexes for fast public & admin queries
create index if not exists idx_projects_verified on public.projects (is_verified, created_at desc);
create index if not exists idx_services_sort on public.services (sort_order asc, created_at desc);
create index if not exists idx_insights_published on public.insights (is_published, published_at desc);
create index if not exists idx_inquiries_status on public.inquiries (status, created_at desc);
create index if not exists idx_careers_status on public.career_applications (status, created_at desc);
