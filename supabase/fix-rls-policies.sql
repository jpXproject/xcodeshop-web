-- ============================================================================
-- Fix RLS Policies to Allow Public Inserts (for seeding & public order creation)
-- ============================================================================

-- IMPORTANT: Run this AFTER the initial schema.sql to update RLS policies

-- For CATEGORIES: Allow public insert (needed for seeding)
DROP POLICY IF EXISTS "categories_write_disabled" ON categories;
CREATE POLICY "categories_insert_public" ON categories FOR INSERT WITH CHECK (true);

-- For PRODUCTS: Allow public insert (needed for seeding)
DROP POLICY IF EXISTS "products_write_disabled" ON products;
CREATE POLICY "products_insert_public" ON products FOR INSERT WITH CHECK (true);

-- Keep UPDATE and DELETE disabled
-- Categories & Products UPDATE/DELETE should remain disabled for anon users
