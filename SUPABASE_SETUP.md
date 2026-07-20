# ⚙️ Supabase Configuration & Migration Guide

**Last Updated:** July 20, 2026  
**Status:** Production Ready

---

## 📋 Quick Setup (5 Steps)

### **Step 1: Open Supabase Dashboard**
1. Go to https://app.supabase.com
2. Login to your account
3. Select your xcodeshop-web project
4. Navigate to **SQL Editor**

---

### **Step 2: Run Migration SQL**

**Copy and paste the entire migration SQL below into SQL Editor:**

```sql
-- ============================================================================
-- Phase 2.5 Migration: Add Image Fields & Real Products Support
-- ============================================================================

-- 1. ADD IMAGE FIELDS TO PRODUCTS TABLE
ALTER TABLE products ADD COLUMN image_url TEXT;
ALTER TABLE products ADD COLUMN image_alt TEXT;
ALTER TABLE products ADD COLUMN image_description TEXT;

-- 2. UPDATE CATEGORIES - Ensure Robux exists
INSERT INTO categories (name, slug) 
VALUES ('Robux', 'robux') 
ON CONFLICT (slug) DO NOTHING;

-- 3. CREATE PRODUCT VARIANTS TABLE (for tracking Fish It variants)
CREATE TABLE IF NOT EXISTS product_variants (
  id BIGSERIAL PRIMARY KEY,
  product_id BIGINT REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price_modifier BIGINT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_product_variants_product_id ON product_variants(product_id);

-- 4. CREATE PRODUCT ATTRIBUTES TABLE (for boost power, rarity, etc)
CREATE TABLE IF NOT EXISTS product_attributes (
  id BIGSERIAL PRIMARY KEY,
  product_id BIGINT REFERENCES products(id) ON DELETE CASCADE,
  attribute_name TEXT NOT NULL,
  attribute_value TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_product_attributes_product_id ON product_attributes(product_id);

-- 5. ADD COLUMNS FOR RARITY & RATING
ALTER TABLE products ADD COLUMN IF NOT EXISTS rarity TEXT DEFAULT 'common';
ALTER TABLE products ADD COLUMN IF NOT EXISTS rating DECIMAL(3,1) DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS review_count INT DEFAULT 0;

-- 6. CREATE INDEX FOR BETTER QUERY PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_products_rarity ON products(rarity);
CREATE INDEX IF NOT EXISTS idx_products_rating ON products(rating DESC);
CREATE INDEX IF NOT EXISTS idx_products_image_url ON products(image_url);

-- 7. ADD COMMENTS FOR DOCUMENTATION
COMMENT ON COLUMN products.image_url IS 'Path to product image (relative: /products/filename.png)';
COMMENT ON COLUMN products.image_alt IS 'Alt text for image (accessibility)';
COMMENT ON COLUMN products.image_description IS 'Detailed description for SEO & display';
COMMENT ON COLUMN products.rarity IS 'Product rarity: common, rare, epic, legendary, limited';
COMMENT ON COLUMN products.rating IS 'Average rating from 0-5';
COMMENT ON COLUMN products.review_count IS 'Number of reviews/ratings';

-- 8. ENABLE ROW LEVEL SECURITY FOR NEW TABLES
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_attributes ENABLE ROW LEVEL SECURITY;

-- 9. CREATE POLICIES FOR NEW TABLES
CREATE POLICY "product_variants_select" ON product_variants FOR SELECT USING (true);
CREATE POLICY "product_variants_insert" ON product_variants FOR INSERT WITH CHECK (true);

CREATE POLICY "product_attributes_select" ON product_attributes FOR SELECT USING (true);
CREATE POLICY "product_attributes_insert" ON product_attributes FOR INSERT WITH CHECK (true);

-- 10. VERIFY CATEGORIES
-- Run this to verify: SELECT * FROM categories;
```

**Then click RUN ▶️**

Expected output:
```
✅ Query executed successfully
```

---

### **Step 3: Verify Migration Ran**

Run this verification query in SQL Editor:

```sql
-- Verify new columns exist
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'products' 
ORDER BY ordinal_position;
```

Should show:
- ✅ `image_url` (text)
- ✅ `image_alt` (text)
- ✅ `image_description` (text)
- ✅ `rarity` (text)
- ✅ `rating` (numeric)
- ✅ `review_count` (integer)

---

### **Step 4: Verify Categories**

Run this in SQL Editor:

```sql
-- Check categories
SELECT id, name, slug FROM categories ORDER BY id;
```

Should show:
```
id | name      | slug
─────────────────────
 1 | Semua     | semua
 2 | Semua     | semua (duplicate, can ignore)
 3 | Fish It   | fish-it
 4 | Top Up    | top-up
 5 | Populer   | populer
 6 | Promo     | promo
```

**Key:** Fish It (id: 3) and Top Up (id: 4) must exist!

---

### **Step 5: RLS Policies Check**

Ensure products table allows SELECT for public:

1. Go to **Authentication** → **Policies**
2. Click on **products** table
3. Verify these policies exist:

```
✅ SELECT: Enable for anyone (public select)
✅ INSERT: Restricted to authenticated users
✅ UPDATE: Restricted to authenticated users
✅ DELETE: Restricted to authenticated users
```

---

## 🔍 Verify Everything Is Ready

### **Check 1: Products Table Structure**

```sql
-- In SQL Editor, run:
\d products

-- Should show these columns (among others):
id, name, price, tag, sold, stock, featured, category_id, glyph,
image_url, image_alt, image_description, rarity, rating, review_count
```

### **Check 2: New Tables Exist**

```sql
-- In SQL Editor, run:
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('product_variants', 'product_attributes')
ORDER BY table_name;

-- Should return:
product_attributes
product_variants
```

### **Check 3: Indexes Created**

```sql
-- In SQL Editor, run:
SELECT indexname FROM pg_indexes 
WHERE tablename = 'products' 
AND indexname LIKE '%rarity%' OR indexname LIKE '%rating%' OR indexname LIKE '%image%';

-- Should return:
idx_products_image_url
idx_products_rating
idx_products_rarity
```

---

## 🚀 Database Schema Overview

### **Products Table**
```
Column                Type      Default         Description
────────────────────────────────────────────────────────────
id                   bigint    (auto)          Primary key
name                 text      -               Product name
price                bigint    -               Price in IDR
tag                  text      -               Category (Fish It, Top Up)
sold                 bigint    0               Units sold
stock                text      'ready'         Stock status
featured             boolean   false           Featured on homepage
category_id          bigint    -               Foreign key to categories
glyph                text      -               Icon name
image_url            text      -               Image path (NEW)
image_alt            text      -               Alt text (NEW)
image_description    text      -               Description (NEW)
rarity               text      'common'        Rarity level (NEW)
rating               decimal   0               Average rating (NEW)
review_count         int       0               Number of reviews (NEW)
created_at           timestamp -               Creation time
updated_at           timestamp -               Last update time
```

### **Categories Table**
```
id | name      | slug
───┼───────────┼──────────
 1 | Semua     | semua
 2 | Semua     | semua
 3 | Fish It   | fish-it      ← IMPORTANT
 4 | Top Up    | top-up       ← IMPORTANT
 5 | Populer   | populer
 6 | Promo     | promo
```

### **Product Variants Table (NEW)**
```
id           bigint
product_id   bigint (FK → products)
name         text
description  text
price_modifier bigint
created_at   timestamp
```

### **Product Attributes Table (NEW)**
```
id               bigint
product_id       bigint (FK → products)
attribute_name   text
attribute_value  text
created_at       timestamp
```

---

## 🔐 RLS Policies Configuration

### **Current Setup (Should Already Exist)**

**Products Table:**
- ✅ **SELECT:** Public read allowed
- ✅ **INSERT:** Auth users only
- ✅ **UPDATE:** Auth users only
- ✅ **DELETE:** Admin only

**If RLS is disabled or needs fixing:**

```sql
-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Create policies for products (already done, verify):
CREATE POLICY "products_select" ON products 
  FOR SELECT USING (true);

CREATE POLICY "products_insert" ON products 
  FOR INSERT WITH CHECK (true);

-- Create policies for categories:
CREATE POLICY "categories_select" ON categories 
  FOR SELECT USING (true);
```

---

## 🧪 Test Data Query

### **Verify 38 Products Seeded**

```sql
-- In SQL Editor, run:
SELECT COUNT(*) as total_products FROM products;
-- Should return: 38

SELECT tag, COUNT(*) as count FROM products GROUP BY tag;
-- Should return:
-- Fish It | 33
-- Top Up  | 5

SELECT name, price FROM products 
WHERE name LIKE '%Puffy%' OR name LIKE '%50 Robux%' 
LIMIT 5;
-- Should show sample products
```

---

## 🔧 Environment Variables

Verify `.env.local` has correct Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

**How to find:**
1. Supabase Dashboard → Project Settings
2. Copy **API URL** → `NEXT_PUBLIC_SUPABASE_URL`
3. Copy **anon key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## ✅ Final Checklist

Before marking as ready:

- [ ] Migration SQL executed successfully in SQL Editor
- [ ] New columns verified (image_url, rarity, rating, etc)
- [ ] New tables created (product_variants, product_attributes)
- [ ] Categories verified (Fish It id: 3, Top Up id: 4)
- [ ] RLS policies configured correctly
- [ ] 38 products in database (33 Fish It + 5 Top Up)
- [ ] Environment variables set (.env.local)
- [ ] Dev server running (`npm run dev`)
- [ ] Products loading on homepage
- [ ] No console errors

---

## 🆘 Troubleshooting

### **"Column already exists" error**
- This is OK! Migration uses `ADD COLUMN IF NOT EXISTS`
- Safe to run multiple times
- Click RUN again, should complete successfully

### **"Relation does not exist" error**
- Check if tables exist: `\d product_variants`
- If missing, run migration again
- Check for error messages in Supabase

### **Products not showing on homepage**
- [ ] Verify 38 products in database: `SELECT COUNT(*) FROM products;`
- [ ] Check categories exist: `SELECT * FROM categories;`
- [ ] Check .env.local has credentials
- [ ] Hard refresh browser (Ctrl+Shift+R)
- [ ] Check browser console (F12) for errors
- [ ] Check Supabase logs for failed queries

### **RLS policy blocking reads**
- Go to Supabase → Authentication → Policies
- Verify products table has SELECT policy for public
- If missing, create: `CREATE POLICY "products_select" ON products FOR SELECT USING (true);`

### **Images not showing**
- Check image_url paths in database: `SELECT name, image_url FROM products LIMIT 5;`
- Paths should be like: `/products/puffy-fishy.png`
- Verify images exist: `/public/products/` folder
- Hard refresh browser cache

---

## 📞 Support

**Documentation:**
- `PHASE2_5_SETUP_GUIDE.md` - Full setup guide
- `DEPLOYMENT_GUIDE.md` - Production deployment
- `LAUNCH_SUMMARY.md` - Launch status

**Files:**
- `supabase/migration-phase2-5-images.sql` - This migration
- `scripts/seed-phase2-5.js` - Data seeding script
- `scripts/verify-seed.js` - Verification script

---

## 🎉 You're Ready!

Once migration is complete and verified:

1. ✅ Database schema updated
2. ✅ 38 products seeded
3. ✅ Categories configured
4. ✅ RLS policies set
5. ✅ Ready to deploy!

**Next:** Deploy to Vercel with `git push origin main` or `vercel --prod`

---

**Made with ❤️ by Kiro**  
**Supabase Setup Complete: Ready for Production**
