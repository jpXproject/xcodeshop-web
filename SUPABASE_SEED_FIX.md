# 🔧 Supabase Seeding Error - Complete Fix

## Error You Got
```
duplicate key value violates unique constraint "categories_name_key"
```

**Penyebab:** Categories sudah ada di database dari seeding attempt sebelumnya

## Solution (3 Steps)

### Step 1: Update RLS Policies (Allow Update/Upsert)

Go to Supabase Dashboard > SQL Editor > New Query

**Copy-paste this:**

```sql
-- Drop old policies
DROP POLICY IF EXISTS "categories_write_disabled" ON categories;
DROP POLICY IF EXISTS "categories_update_disabled" ON categories;
DROP POLICY IF EXISTS "categories_insert_public" ON categories;
DROP POLICY IF EXISTS "products_write_disabled" ON products;
DROP POLICY IF EXISTS "products_update_disabled" ON products;
DROP POLICY IF EXISTS "products_insert_public" ON products;

-- Create new policies that allow INSERT & UPDATE
CREATE POLICY "categories_insert_public" ON categories FOR INSERT WITH CHECK (true);
CREATE POLICY "categories_update_public" ON categories FOR UPDATE WITH CHECK (true);
CREATE POLICY "products_insert_public" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "products_update_public" ON products FOR UPDATE WITH CHECK (true);
```

Click **Run**

### Step 2: Clear Database (Optional but Recommended)

If you want to start fresh:

```sql
DELETE FROM products WHERE 1=1;
DELETE FROM categories WHERE 1=1;
```

### Step 3: Run Seed Script

```bash
node scripts/seed-database.js
```

**Expected output:**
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

---

## ✅ Verification

Go to Supabase Dashboard > Table Editor

Check:
- [ ] `categories` table has 5 rows (Semua, Fish It, Top Up, Populer, Promo)
- [ ] `products` table has 12 rows
- [ ] All product names are correct
- [ ] Prices show correctly

---

## Why This Works

Before:
- ❌ `categories_write_disabled` policy blocked all INSERT
- ❌ Duplicate data from previous failed seeding

After:
- ✅ New policy allows INSERT & UPDATE
- ✅ Script uses UPSERT instead of INSERT
- ✅ If data exists, it updates instead of failing
- ✅ If new, it inserts cleanly

---

## 🚀 Next Steps

After successful seeding:

```bash
# Test the app
npm run dev

# Visit http://localhost:3000
# Check if:
# - Products load from database ✅
# - Categories filter works ✅
# - Can add to cart ✅
# - Can create order ✅
```

---

## Troubleshooting

**If still getting duplicate key error:**
1. Go to Supabase > Table Editor > categories
2. Delete all rows manually
3. Run seed script again

**If still getting RLS error:**
1. Make sure you ran the SQL fix
2. Wait 5 seconds for policies to take effect
3. Try again

**If products don't show on homepage:**
1. Check browser console for errors
2. Verify products in Supabase Table Editor
3. Refresh page (Ctrl+R)
4. Clear browser cache if needed

---

## 💡 Important Notes

- These RLS policies allow **public INSERT & UPDATE** for development
- In production, you'd want stricter policies
- DELETE is still blocked (can't accidentally delete data)
- This is safe for development phase
