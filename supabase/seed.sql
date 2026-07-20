-- ============================================================================
-- XCodeShop Seed Data
-- Run this after schema.sql is executed
-- ============================================================================

-- STEP 1: Insert Categories
INSERT INTO categories (name, slug) VALUES
  ('Semua', 'semua'),
  ('Fish It', 'fishit'),
  ('Top Up', 'topup'),
  ('Populer', 'populer'),
  ('Promo', 'promo')
ON CONFLICT (slug) DO NOTHING;

-- STEP 2: Insert Products
-- Get category IDs first by running: SELECT id, slug FROM categories;
-- Then use those IDs in the INSERT below

-- Note: Replace {fishit_id}, {topup_id}, etc with actual category IDs from your database
-- Example: if fishit category has id=2, topup has id=3, then:

INSERT INTO products (name, tag, category_id, price, sold, stock, featured, glyph) VALUES
  -- Fish It Products
  ('Ability Spin x1', 'Fish It', 2, 5000, 812, 'ready', false, 'spin'),
  ('Ability Spin x10', 'Fish It', 2, 42000, 654, 'ready', true, 'spin'),
  ('Ability Spin x25', 'Fish It', 2, 98000, 301, 'ready', false, 'spin'),
  ('Boost Peruntungan x8 — 6 Jam', 'Fish It', 2, 39000, 120, 'ready', false, 'luck'),
  ('Boost Peruntungan x8 — 24 Jam', 'Fish It', 2, 89000, 245, 'ready', true, 'luck'),
  ('Boost Peruntungan x8 — 7 Hari', 'Fish It', 2, 289000, 58, 'limited', false, 'luck'),
  ('Mutation Charm', 'Fish It', 2, 26500, 190, 'ready', false, 'charm'),
  ('Peti Telur Langka', 'Fish It', 2, 46000, 88, 'ready', false, 'egg'),
  ('Pass Server Mewah — 1 Hari', 'Fish It', 2, 10500, 64, 'ready', false, 'pass'),
  ('Pancing Legendaris', 'Fish It', 2, 33500, 0, 'habis', false, 'rod'),
  -- Top Up Products
  ('Top Up Robux 100', 'Top Up', 3, 15500, 430, 'ready', false, 'robux'),
  ('Top Up Robux 400', 'Top Up', 3, 58000, 512, 'ready', true, 'robux')
ON CONFLICT DO NOTHING;

-- ============================================================================
-- MANUAL STEPS AFTER RUNNING SEED DATA
-- ============================================================================
-- 1. Go to Supabase Dashboard > SQL Editor
-- 2. Copy this entire seed.sql file
-- 3. Run it in a new query
-- 4. Verify data was inserted:
--    SELECT * FROM categories;
--    SELECT * FROM products;
-- ============================================================================
