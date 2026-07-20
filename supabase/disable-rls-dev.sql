-- ============================================================================
-- DEVELOPMENT OPTION: Disable RLS Entirely
-- This completely disables RLS for faster development
-- WARNING: Only use for development, NOT production!
-- ============================================================================

-- Disable RLS on categories table
ALTER TABLE categories DISABLE ROW LEVEL SECURITY;

-- Disable RLS on products table
ALTER TABLE products DISABLE ROW LEVEL SECURITY;

-- Disable RLS on orders table (for consistency)
ALTER TABLE orders DISABLE ROW LEVEL SECURITY;

-- Verify RLS is disabled
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename IN ('categories', 'products', 'orders') 
AND schemaname = 'public';
