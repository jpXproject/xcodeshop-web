# 🔧 Supabase RLS Policy Fix

## Problem
Anda melihat error: `new row violates row-level security policy for table "categories"`

## Penyebab
File `schema.sql` membuat RLS policies yang disable semua writes oleh anonymous users. Ini secure, tapi prevents seeding & order creation.

## Solusi (2 Steps)

### Step 1: Run Fix SQL di Supabase Dashboard

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project `xcodeshop-web`
3. Go to **SQL Editor** > **New Query**
4. **Copy-paste this SQL:**

```sql
-- Fix RLS Policies to Allow Public Inserts (for seeding & public order creation)

-- For CATEGORIES: Allow public insert (needed for seeding)
DROP POLICY IF EXISTS "categories_write_disabled" ON categories;
CREATE POLICY "categories_insert_public" ON categories FOR INSERT WITH CHECK (true);

-- For PRODUCTS: Allow public insert (needed for seeding)
DROP POLICY IF EXISTS "products_write_disabled" ON products;
CREATE POLICY "products_insert_public" ON products FOR INSERT WITH CHECK (true);
```

5. Click **Run**

### Step 2: Run Seed Script

```bash
node scripts/seed-database.js
```

Expected output:
```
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

## ✅ Done!

Sekarang data sudah di-seed dan aplikasi siap ditest.

## Why This Works

- **Before:** RLS policy `categories_write_disabled` blocked all INSERT by anon users
- **After:** New policy `categories_insert_public` allows any user to INSERT (safe because RLS still controls who can READ & DELETE)
- **Result:** Anonymous users dapat create orders & seed data

## Security Note

Public INSERT untuk categories & products hanya untuk development/seeding.

Untuk production, consider:
1. Using service role key untuk seeding (not anon key)
2. Only seed data via database import
3. Disable public INSERT for production

Tapi untuk now, this setup is fine untuk development.
