# ✅ SUPABASE COMPLETE SETUP & VERIFICATION

**Version:** 2.5.0  
**Status:** Ready to Deploy  
**Last Updated:** July 20, 2026

---

## 🎯 MISSION

Get your Supabase database ready for XCodeShop Phase 2.5 with:
- ✅ Schema migration (new columns & tables)
- ✅ 38 products seeded
- ✅ Categories configured
- ✅ Data verified
- ✅ Application connected

---

## 📋 PREREQUISITES

- [ ] Supabase account (supabase.com)
- [ ] XCodeShop project created in Supabase
- [ ] `.env.local` file with credentials
- [ ] Node.js 18+ installed
- [ ] npm installed

---

## ⚡ STEP-BY-STEP GUIDE

### **STEP 1: Access Supabase SQL Editor**

1. Go to **https://app.supabase.com**
2. **Login** with your credentials
3. **Select Project:** xcodeshop-web
4. **Click:** SQL Editor (left sidebar)
5. **Click:** New Query (or blank editor)

---

### **STEP 2: Copy Migration SQL**

**Find and copy entire SQL from:**
```
File: supabase/migration-phase2-5-images.sql
```

**The SQL does:**
- Adds image columns to products table
- Creates new tables (variants, attributes)
- Adds rarity & rating columns
- Creates performance indexes
- Enables RLS policies

---

### **STEP 3: Paste & Run Migration**

1. **Paste** the entire SQL into SQL Editor
2. **Review** for errors
3. **Click:** RUN ▶️ button
4. **Wait** for completion

**Expected Result:**
```
✅ Query executed successfully
```

**If you see "Column already exists":**
- ✅ This is OK! 
- The migration uses IF NOT EXISTS for safety
- Click RUN again, should complete

---

### **STEP 4: Verify Migration Columns**

**Run this verification query:**

```sql
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'products'
ORDER BY ordinal_position;
```

**You should see these NEW columns:**
- ✅ `image_url` (text)
- ✅ `image_alt` (text)
- ✅ `image_description` (text)
- ✅ `rarity` (text)
- ✅ `rating` (numeric)
- ✅ `review_count` (integer)

---

### **STEP 5: Verify New Tables**

**Run this query:**

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
AND table_name IN ('product_variants', 'product_attributes');
```

**Expected Results:**
- ✅ `product_attributes`
- ✅ `product_variants`

---

### **STEP 6: Verify Categories**

**Run this query:**

```sql
SELECT id, name, slug FROM categories ORDER BY id;
```

**Expected Results:**
```
id | name      | slug
───┼───────────┼───────────
 1 | Semua     | semua
 2 | Semua     | semua
 3 | Fish It   | fish-it      ← IMPORTANT ✅
 4 | Top Up    | top-up       ← IMPORTANT ✅
 5 | Populer   | populer
 6 | Promo     | promo
```

**KEY:** Fish It must have id: 3, Top Up must have id: 4

---

### **STEP 7: Verify RLS Policies**

In Supabase Dashboard:

1. **Go to:** Authentication → Policies
2. **Select:** products table
3. **Check these policies exist:**

```
✅ SELECT: Enable for anyone (public access)
✅ INSERT: Restricted to authenticated users
✅ UPDATE: Restricted to authenticated users  
✅ DELETE: Restricted to authenticated users
```

**If missing SELECT policy, create it:**

```sql
CREATE POLICY "products_select" ON products
FOR SELECT USING (true);
```

---

### **STEP 8: Verify Environment Variables**

**Check `.env.local` file:**

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxxxxxxxxxxxxx
```

**To find in Supabase:**
1. Project Settings (gear icon)
2. API tab
3. Copy URL → `NEXT_PUBLIC_SUPABASE_URL`
4. Copy anon key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 🌱 SEED DATABASE

### **Run Seeding Script**

```bash
node scripts/seed-phase2-5.js
```

**Expected Output:**
```
🌱 Starting Phase 2.5 database seed...

📍 Fetching category IDs...
✅ Found categories: Fish It (3), Robux (4)

🗑️  Clearing existing products...

📦 Inserting 34 Fish It products...
✅ Inserted 33 Fish It products

💎 Inserting 5 Robux products...
✅ Inserted 5 Robux products

✅ Phase 2.5 seed completed successfully!
📊 Total products: 38
🎉 Ready for Phase 2.5 deployment!
```

**If Error:**
- Check .env.local credentials
- Verify migration completed
- Verify categories exist (step 6)

---

## ✅ VERIFY SEEDED DATA

### **Verification Script**

```bash
node scripts/verify-seed.js
```

**Expected Output:**
```
📊 Verifying seeded data...

✅ Total products in database: 38

🐟 Fish It products: 33
   Sample: Puffy Fishy - Rp75000

💎 Top Up/Robux products: 5
   Sample: 50 Robux - Rp99000

📦 Stock status distribution:
   ready: 31
   limited: 7

⭐ Featured products: 7

✅ Data verification complete!
```

---

## 🧪 MANUAL VERIFICATION QUERIES

### **Test 1: Count Products**

```sql
SELECT COUNT(*) as total_products FROM products;
```

Expected: **38**

---

### **Test 2: Count by Category**

```sql
SELECT tag, COUNT(*) as count FROM products GROUP BY tag;
```

Expected:
```
tag        | count
───────────┼──────
Fish It    |  33
Top Up     |   5
```

---

### **Test 3: Sample Products**

```sql
SELECT name, price, stock, sold FROM products LIMIT 5;
```

Should show real products like:
- Puffy Fishy - 75000
- Boost Converter - 85000
- Unicorn - 110000
- etc.

---

### **Test 4: Featured Products**

```sql
SELECT name, price FROM products WHERE featured = true;
```

Expected: 7 featured products

---

### **Test 5: Stock Distribution**

```sql
SELECT stock, COUNT(*) FROM products GROUP BY stock;
```

Expected:
- ready: 31
- limited: 7

---

### **Test 6: Rarity Distribution**

```sql
SELECT rarity, COUNT(*) FROM products GROUP BY rarity;
```

Expected various rarity levels: common, uncommon, rare, epic, legendary

---

## 🔄 DATABASE SCHEMA

### **Products Table (Updated)**

```sql
Column              | Type        | Default
────────────────────┼─────────────┼─────────────
id                  | bigint      | (auto)
name                | text        | -
price               | bigint      | -
tag                 | text        | -
sold                | bigint      | 0
stock               | text        | 'ready'
featured            | boolean     | false
category_id         | bigint      | -
glyph               | text        | -
image_url           | text        | - (NEW)
image_alt           | text        | - (NEW)
image_description   | text        | - (NEW)
rarity              | text        | 'common' (NEW)
rating              | decimal     | 0 (NEW)
review_count        | integer     | 0 (NEW)
created_at          | timestamp   | now()
updated_at          | timestamp   | now()
```

### **Categories Table**

```
id | name      | slug
───┼───────────┼──────────
3  | Fish It   | fish-it
4  | Top Up    | top-up
```

### **New Tables**

**product_variants:**
- id, product_id, name, description, price_modifier, created_at

**product_attributes:**
- id, product_id, attribute_name, attribute_value, created_at

---

## 🐛 TROUBLESHOOTING

### **Problem: "Column already exists" error**

**Solution:**
- This is normal and safe
- The migration uses `IF NOT EXISTS`
- Click RUN again
- Should complete successfully
- No data loss

---

### **Problem: Categories not found**

**Solution:**
1. Run migration again (step 3)
2. Check if Fish It (id: 3) and Top Up (id: 4) exist
3. If missing, create manually:

```sql
INSERT INTO categories (name, slug)
VALUES ('Fish It', 'fish-it'), ('Top Up', 'top-up')
ON CONFLICT (slug) DO NOTHING;
```

---

### **Problem: Seed script fails**

**Solution:**
1. Verify .env.local has correct credentials
2. Verify migration completed successfully
3. Verify categories exist (Fish It: 3, Top Up: 4)
4. Run migration again if needed
5. Then run seed again

---

### **Problem: Products not showing on website**

**Solution:**
1. Verify 38 products in database
2. Verify .env.local credentials correct
3. Hard refresh browser (Ctrl+Shift+R)
4. Check browser console (F12) for errors
5. Restart dev server: `npm run dev`

---

### **Problem: Images not displaying**

**Solution:**
1. Generate images:
   ```bash
   node scripts/generate-product-images.js
   ```
2. Check `/public/products/` folder exists
3. Check image paths in database:
   ```sql
   SELECT name, image_url FROM products LIMIT 5;
   ```
   Paths should be like: `/products/puffy-fishy.png`

---

## 📊 SETUP PROGRESS TRACKER

| Step | Task | Status | Time |
|------|------|--------|------|
| 1 | Access SQL Editor | ⏳ | 1 min |
| 2 | Copy Migration SQL | ⏳ | 2 min |
| 3 | Run Migration | ⏳ | 3 min |
| 4 | Verify Columns | ⏳ | 2 min |
| 5 | Verify Tables | ⏳ | 1 min |
| 6 | Verify Categories | ⏳ | 1 min |
| 7 | Verify RLS | ⏳ | 2 min |
| 8 | Check Env Vars | ⏳ | 1 min |
| **TOTAL** | **Database Setup** | ⏳ | **13 min** |
| 9 | Run Seed Script | ⏳ | 2 min |
| 10 | Verify Data | ⏳ | 1 min |
| **TOTAL** | **Complete Setup** | ⏳ | **16 min** |

---

## ✅ FINAL VERIFICATION CHECKLIST

Before declaring "Supabase Ready":

**Database Schema:**
- [ ] image_url column exists
- [ ] image_alt column exists
- [ ] image_description column exists
- [ ] rarity column exists
- [ ] rating column exists
- [ ] review_count column exists
- [ ] product_variants table exists
- [ ] product_attributes table exists

**Data:**
- [ ] 38 total products
- [ ] 33 Fish It products
- [ ] 5 Top Up products
- [ ] 31 products with stock='ready'
- [ ] 7 products with stock='limited'
- [ ] 7 featured products

**Configuration:**
- [ ] .env.local has NEXT_PUBLIC_SUPABASE_URL
- [ ] .env.local has NEXT_PUBLIC_SUPABASE_ANON_KEY
- [ ] RLS policies enable public SELECT on products
- [ ] Categories: Fish It (id: 3), Top Up (id: 4)

**Application:**
- [ ] Dev server starts: `npm run dev`
- [ ] Homepage loads at http://localhost:3000
- [ ] 38 products visible
- [ ] No console errors
- [ ] Filtering works

---

## 🎉 YOU'RE DONE!

Once all checks pass:

✅ Supabase is ready for production
✅ Database is populated
✅ Application can connect
✅ Ready to deploy!

**Next Step:** Deploy to Vercel

```bash
npm run build
vercel --prod
```

---

## 📞 QUICK REFERENCE

**Supabase Login:** https://app.supabase.com  
**SQL Editor:** In Supabase → SQL Editor  
**Seed Script:** `node scripts/seed-phase2-5.js`  
**Verify Script:** `node scripts/verify-seed.js`  
**Migration File:** `supabase/migration-phase2-5-images.sql`  
**Env File:** `.env.local`

---

Made with ❤️ by Kiro  
Supabase Setup: Complete & Ready  
Production Ready: July 20, 2026
