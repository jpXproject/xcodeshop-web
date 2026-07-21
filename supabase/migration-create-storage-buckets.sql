-- ============================================================================
-- Migration: Create Supabase Storage buckets (products, headers) + RLS
-- Date: 2026-07-21
-- Purpose: Allow Admin Products to upload images directly via ImageUploader
-- ============================================================================

-- 1) Bucket untuk gambar produk (600x600 recommended)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'products',
  'products',
  true,                          -- public read
  5 * 1024 * 1024,               -- 5 MB
  ARRAY['image/png', 'image/jpeg', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- 2) Bucket untuk banner/header (1920x600 recommended)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'headers',
  'headers',
  true,
  10 * 1024 * 1024,
  ARRAY['image/png', 'image/jpeg', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- 3) Hapus policy lama (jika ada re-run)
DROP POLICY IF EXISTS "anon_read_products_bucket"   ON storage.objects;
DROP POLICY IF EXISTS "anon_write_products_bucket"  ON storage.objects;
DROP POLICY IF EXISTS "anon_read_headers_bucket"    ON storage.objects;
DROP POLICY IF EXISTS "anon_write_headers_bucket"   ON storage.objects;
DROP POLICY IF EXISTS "auth_read_products_bucket"   ON storage.objects;
DROP POLICY IF EXISTS "auth_write_products_bucket"  ON storage.objects;
DROP POLICY IF EXISTS "auth_read_headers_bucket"    ON storage.objects;
DROP POLICY IF EXISTS "auth_write_headers_bucket"   ON storage.objects;

-- 4) Public read untuk semua bucket (semua orang bisa lihat gambar)
CREATE POLICY "anon_read_products_bucket"  ON storage.objects FOR SELECT TO anon         USING (bucket_id IN ('products', 'headers'));
CREATE POLICY "auth_read_products_bucket"  ON storage.objects FOR SELECT TO authenticated USING (bucket_id IN ('products', 'headers'));

-- 5) Anon write (admin panel pakai anon key; untuk production pakai service-role + auth)
CREATE POLICY "anon_write_products_bucket" ON storage.objects FOR INSERT TO anon         WITH CHECK (bucket_id IN ('products', 'headers'));
CREATE POLICY "anon_update_products_bucket" ON storage.objects FOR UPDATE TO anon         USING (bucket_id IN ('products', 'headers'));
CREATE POLICY "anon_delete_products_bucket" ON storage.objects FOR DELETE TO anon         USING (bucket_id IN ('products', 'headers'));
CREATE POLICY "auth_write_products_bucket" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id IN ('products', 'headers'));
CREATE POLICY "auth_update_products_bucket" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id IN ('products', 'headers'));
CREATE POLICY "auth_delete_products_bucket" ON storage.objects FOR DELETE TO authenticated USING (bucket_id IN ('products', 'headers'));

-- 6) Verifikasi
SELECT id, name, public, (file_size_limit / 1024 / 1024) || ' MB' AS max_size
FROM storage.buckets
WHERE id IN ('products', 'headers');
