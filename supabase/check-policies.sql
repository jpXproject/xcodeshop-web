-- Check current policies on categories table
SELECT schemaname, tablename, policyname, permissive, roles, qual, with_check
FROM pg_policies
WHERE tablename = 'categories'
ORDER BY policyname;

-- Check current policies on products table
SELECT schemaname, tablename, policyname, permissive, roles, qual, with_check
FROM pg_policies
WHERE tablename = 'products'
ORDER BY policyname;
