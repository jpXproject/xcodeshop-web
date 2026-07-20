# 🔧 RLS Policy Complete Fix - Step by Step

## Problem
```
Error during seeding: new row violates row-level security policy (USING expression) for table "categories"
```

**Root Cause:** RLS policies are still blocking UPSERT operations

---

## Solution: 2 Options

### ⭐ OPTION A: Simple Fix (Recommended for Dev) - Disable RLS

**This is the fastest way for development:**

1. Go to **Supabase Dashboard > SQL Editor > New Query**
2. **Copy-paste this entire SQL:**

```sql
-- Disable RLS on tables for development
ALTER TABLE categories DISABLE ROW LEVEL SECURITY;
ALTER TABLE products DISABLE ROW LEVEL SECURITY;
ALTER TABLE orders DISABLE ROW LEVEL SECURITY;
ALTER TABLE banners DISABLE ROW LEVEL SECURITY;
ALTER TABLE coupons DISABLE ROW LEVEL SECURITY;
ALTER TABLE settings DISABLE ROW LEVEL SECURITY;
```

3. Click **Run**
4. You'll see a message like "ALTER TABLE"

**Then run seed script:**
```bash
node scripts/seed-database.js
```

---

### 🛡️ OPTION B: Proper Fix (For Production) - Reset Policies

If you want to keep RLS enabled (recommended for security):

1. Go to **Supabase Dashboard > SQL Editor > New Query**
2. **Copy-paste this:**

```sql
-- Drop ALL old policies first
DROP POLICY IF EXISTS "categories_read_public" ON categories;
DROP POLICY IF EXISTS "categories_write_disabled" ON categories;
DROP POLICY IF EXISTS "categories_update_disabled" ON categories;
DROP POLICY IF EXISTS "categories_delete_disabled" ON categories;
DROP POLICY IF EXISTS "categories_insert_public" ON categories;
DROP POLICY IF EXISTS "categories_update_public" ON categories;

DROP POLICY IF EXISTS "products_read_public" ON products;
DROP POLICY IF EXISTS "products_write_disabled" ON products;
DROP POLICY IF EXISTS "products_update_disabled" ON products;
DROP POLICY IF EXISTS "products_delete_disabled" ON products;
DROP POLICY IF EXISTS "products_insert_public" ON products;
DROP POLICY IF EXISTS "products_update_public" ON products;

-- Create simple permissive policies (for development)
CREATE POLICY "categories_all" ON categories FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "products_all" ON products FOR ALL USING (true) WITH CHECK (true);
```

3. Click **Run**

**Then run seed script:**
```bash
node scripts/seed-database.js
```

---

## Which Option to Choose?

| Aspect | Option A (Disable RLS) | Option B (Reset Policies) |
|--------|----------------------|--------------------------|
| **Easiest?** | ✅ Yes | ❌ More complex |
| **Fastest?** | ✅ Yes | ❌ Slower |
| **Secure?** | ❌ No (dev only) | ✅ Better |
| **Recommended for Dev?** | ✅ YES | ✅ Also good |
| **Recommended for Prod?** | ❌ NO | ✅ YES |

**For now:** Use **Option A** (Disable RLS)

---

## Step-by-Step (Option A - Recommended)

### Step 1: Disable RLS

**SQL:**
```sql
ALTER TABLE categories DISABLE ROW LEVEL SECURITY;
ALTER TABLE products DISABLE ROW LEVEL SECURITY;
ALTER TABLE orders DISABLE ROW LEVEL SECURITY;
ALTER TABLE banners DISABLE ROW LEVEL SECURITY;
ALTER TABLE coupons DISABLE ROW LEVEL SECURITY;
ALTER TABLE settings DISABLE ROW LEVEL SECURITY;
```

### Step 2: Run Seed Script

```bash
cd d:\WEBSITES\xcodeshop-web
node scripts/seed-database.js
```

**Expected output:**
```
◇ injected env (2) from .env.local
🌱 Starting database seed...
📍 Inserting categories...
✅ Inserted 5 categories

📦 Inserting products...
✅ Inserted 12 products

🔍 Verifying data...
✅ Total products in database: 12
✅ Total categories in database: 5

🎉 Database seeding completed successfully!
```

### Step 3: Verify in Dashboard

1. Go to Supabase Dashboard
2. Go to **Table Editor**
3. Click on **categories** table
   - Should show 5 rows (Semua, Fish It, Top Up, Populer, Promo)
4. Click on **products** table
   - Should show 12 rows

### Step 4: Test App

```bash
npm run dev
```

Visit http://localhost:3000 and check:
- [ ] Products load from database
- [ ] Can add to cart
- [ ] Can navigate categories
- [ ] Can create order

---

## 📋 Troubleshooting

### Still Getting RLS Error?

1. Make sure you ran the SQL
2. Wait 5-10 seconds (Supabase needs time to apply changes)
3. Try seed script again:
   ```bash
   node scripts/seed-database.js
   ```

### Products Not Showing on Homepage?

1. Check if seed was successful (check Table Editor)
2. Refresh browser (Ctrl+R or Cmd+R)
3. Clear browser cache
4. Check browser console (F12) for errors
5. Restart dev server (Ctrl+C then npm run dev)

### Seed Script Still Fails?

Try this manual approach:

**Option 1: Clear & Reseed**
```sql
-- Delete existing data
DELETE FROM products WHERE 1=1;
DELETE FROM categories WHERE 1=1;
```
Then run seed script again

**Option 2: Check RLS Status**
```sql
-- See current RLS status
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE tablename IN ('categories', 'products') 
AND schemaname = 'public';

-- Should show: rowsecurity = false
```

---

## 🚀 After Successful Seeding

### 1. Test Homepage
```bash
npm run dev
# Go to http://localhost:3000
```

### 2. Check Products Load
- Homepage should show 12 products
- Can filter by category
- Can search products
- Can add to cart

### 3. Test Order Creation
- Click on a product
- Fill order form
- Submit
- Should see confirmation

### 4. Test Order Tracking
- Go to /track
- Search by invoice ID (XCS-00001, etc)
- Should show order details

---

## 🔐 Next Steps (After Development)

When moving to production:

1. **Re-enable RLS** (for security):
   ```sql
   ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
   ALTER TABLE products ENABLE ROW LEVEL SECURITY;
   ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
   ```

2. **Create proper policies** (restrict access):
   ```sql
   -- Only authenticated users can write
   -- Public can read
   -- This is more complex - we'll do this when you're ready for production
   ```

---

## 💡 Important Notes

- **RLS disabled = No security for these tables** (OK for dev)
- **Orders table** still has proper RLS (doesn't matter since we disabled it)
- **Settings table** doesn't need RLS anyway
- This setup is **for development only**
- **Before production:** We'll re-enable proper RLS

---

## ✅ You're Ready!

After completing this, you'll have:
- ✅ Database with 5 categories
- ✅ Database with 12 products
- ✅ App working with real data
- ✅ Ready for Phase 2 enhancements

**Let's build! 🚀**
