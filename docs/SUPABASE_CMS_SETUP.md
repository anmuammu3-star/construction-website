# SAKRIC CONSTRUCTION — Supabase CMS & Vercel Deployment Guide

## 1. Security Rules
- **Never** expose `SUPABASE_SERVICE_ROLE_KEY` in frontend code or `VITE_*` environment variables.
- Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` belong in `.env` or Vercel client environment variables.
- All authorization is enforced in PostgreSQL via Row Level Security (`public.is_sakric_admin()`).

---

## 2. Database & Storage Setup
1. Create a new Supabase project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase Dashboard and execute the migrations in exact order:
   - `supabase/migrations/0001_sakric_cms_schema.sql` (creates tables, triggers, `is_sakric_admin()`, and RLS policies).
   - `supabase/migrations/0002_storage_buckets.sql` (creates the `sakric-media` bucket with 5MB image-only restrictions and admin upload/delete RLS policies).

---

## 3. Create the First Administrator Account
1. In Supabase Dashboard → **Authentication → Users**, invite or create an administrator user (`email` + `password`).
2. Copy that user's **UUID** (`id` from `auth.users`).
3. Run the following SQL in the Supabase SQL Editor (replacing `<USER_UUID>` and `<ADMIN_EMAIL>`):

```sql
INSERT INTO public.admin_profiles (user_id, email, role, is_active)
VALUES ('<USER_UUID>', '<ADMIN_EMAIL>', 'admin', true)
ON CONFLICT (user_id) DO UPDATE
SET is_active = true, role = 'admin';
```

Only users present in `public.admin_profiles` with `is_active = true` can pass `ProtectedAdminRoute` and satisfy PostgreSQL RLS write policies.

---

## 4. Local Environment Setup
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Populate:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-public-anon-key
   ```
3. Start the app:
   ```bash
   npm run dev
   ```
4. Navigate to `/admin/login` to access the CMS console.

---

## 5. Vercel Production Deployment
1. Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel.
2. In **Project Settings → Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Vercel automatically uses `vercel.json` (`npm run build`, `dist` output, SPA rewrite fallback, immutable `/assets/*` caching, and security headers).
4. In Supabase Dashboard → **Authentication → URL Configuration**, add your production Vercel domain to **Site URL** and **Redirect URLs**.
