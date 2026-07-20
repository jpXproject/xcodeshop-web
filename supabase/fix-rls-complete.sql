-- ============================================================================
-- Complete RLS Policy Fix - Allow Public Insert & Upsert
-- ============================================================================

-- For CATEGORIES: Allow public insert AND update
DROP POLICY IF EXISTS "categories_write_disabled" ON categories;
DROP POLICY IF EXISTS "categories_update_disabled" ON categories;
DROP POLICY IF EXISTS "categories_insert_public" ON categories;

CREATE POLICY "categories_insert_public" ON categories FOR INSERT WITH CHECK (true);
CREATE POLICY "categories_update_public" ON categories FOR UPDATE WITH CHECK (true);

-- For PRODUCTS: Allow public insert AND update
DROP POLICY IF EXISTS "products_write_disabled" ON products;
DROP POLICY IF EXISTS "products_update_disabled" ON products;
DROP POLICY IF EXISTS "products_insert_public" ON products;

CREATE POLICY "products_insert_public" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "products_update_public" ON products FOR UPDATE WITH CHECK (true);

-- Keep DELETE policies disabled (prevent accidental deletion)
