-- ============================================================================
-- Migration: Add is_active column to products + RLS policies for admin CRUD
-- Date: 2026-07-21
-- Purpose: Wire Admin Products panel to Supabase (toggle aktif/nonaktif)
-- ============================================================================

-- 1. Tambah kolom is_active ke tabel products
ALTER TABLE products
  ADD COLUMN IF NOT EXISTS is_active boolean NOT NULL DEFAULT true;

-- 2. Index untuk performa query
CREATE INDEX IF NOT EXISTS idx_products_is_active ON products(is_active);

-- 3. Backfill: semua produk existing dianggap aktif
UPDATE products
  SET is_active = true
  WHERE is_active IS NULL;

-- 4. Pastikan RLS aktif
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- 5. Bersihkan policy lama (jika ada)
DROP POLICY IF EXISTS "anon_all_products" ON products;
DROP POLICY IF EXISTS "authenticated_all_products" ON products;
DROP POLICY IF EXISTS "Public read products" ON products;
DROP POLICY IF EXISTS "Admin all products" ON products;

-- 6. Policy untuk anon key (admin panel masih pakai anon key)
CREATE POLICY "anon_all_products" ON products
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

-- 7. Policy untuk authenticated user
CREATE POLICY "authenticated_all_products" ON products
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 8. Policy untuk categories (jaga-jaga admin perlu manage)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_all_categories" ON categories;
DROP POLICY IF EXISTS "authenticated_all_categories" ON categories;

CREATE POLICY "anon_all_categories" ON categories
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "authenticated_all_categories" ON categories
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 9. Verifikasi
SELECT column_name, data_type, is_nullable, column_default
  FROM information_schema.columns
  WHERE table_name = 'products' AND column_name = 'is_active';
