-- SAKRIC CONSTRUCTION — Supabase Storage Bucket & Policies for Project Media

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'sakric-media',
  'sakric-media',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Public read access for published architectural photography
CREATE POLICY "Public views sakric-media objects"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'sakric-media');

-- Admin-only upload, replace, and delete
CREATE POLICY "Admins upload sakric-media objects"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'sakric-media'
    AND public.is_sakric_admin()
  );

CREATE POLICY "Admins update sakric-media objects"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'sakric-media'
    AND public.is_sakric_admin()
  )
  WITH CHECK (
    bucket_id = 'sakric-media'
    AND public.is_sakric_admin()
  );

CREATE POLICY "Admins delete sakric-media objects"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'sakric-media'
    AND public.is_sakric_admin()
  );
