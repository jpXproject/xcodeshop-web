-- ============================================================================
-- NUCLEAR OPTION: Reset All RLS Policies
-- This completely resets RLS for categories and products tables
-- ONLY for development - use proper policies in production!
-- ============================================================================

-- Step 1: Drop ALL existing policies on categories
DROP POLICY IF EXISTS "categories_read_public" ON categories;
DROP POLICY IF EXISTS "categories_write_disabled" ON categories;
DROP POLICY IF EXISTS "categories_update_disabled" ON categories;
DROP POLICY IF EXISTS "categories_delete_disabled" ON categories;
DROP POLICY IF EXISTS "categories_insert_public" ON categories;
DROP POLICY IF EXISTS "categories_update_public" ON categories;

-- Step 2: Drop ALL existing policies on products
DROP POLICY IF EXISTS "products_read_public" ON products;
DROP POLICY IF EXISTS "products_write_disabled" ON products;
DROP POLICY IF EXISTS "products_update_disabled" ON products;
DROP POLICY IF EXISTS "products_delete_disabled" ON products;
DROP POLICY IF EXISTS "products_insert_public" ON products;
DROP POLICY IF EXISTS "products_update_public" ON products;

-- Step 3: Create permissive policies (allow everything for development)
-- Categories - Allow all operations
CREATE POLICY "categories_all" ON categories FOR ALL USING (true) WITH CHECK (true);

-- Products - Allow all operations
CREATE POLICY "products_all" ON products FOR ALL USING (true) WITH CHECK (true);

-- Step 4: Verify by listing all policies
SELECT tablename, policyname FROM pg_policies WHERE tablename IN ('categories', 'products');
