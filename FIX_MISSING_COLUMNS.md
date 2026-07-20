# ⚠️ MISSING COLUMNS FIX

**Error:** `column products.inventory_quantity does not exist`

**Solution:** Run migration SQL in Supabase

---

## 🔧 HOW TO FIX (5 MINUTES)

### **Step 1: Open Supabase**

1. Go to: https://app.supabase.com
2. Login
3. Select: xcodeshop-web project
4. Click: **SQL Editor** (left sidebar)
5. Click: **New Query**

---

### **Step 2: Run This SQL**

Copy-paste these SQL commands:

```sql
-- Add missing columns to products table
ALTER TABLE products ADD COLUMN IF NOT EXISTS inventory_quantity INT DEFAULT 50;
ALTER TABLE products ADD COLUMN IF NOT EXISTS reorder_threshold INT DEFAULT 10;

-- Verify columns exist
-- SELECT column_name FROM information_schema.columns 
-- WHERE table_name = 'products' 
-- ORDER BY ordinal_position;
```

Then click: **RUN ▶️**

---

### **Step 3: Verify**

Run this query to check:

```sql
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'products'
AND column_name IN ('inventory_quantity', 'reorder_threshold')
ORDER BY ordinal_position;
```

Should show:
```
column_name          | data_type
─────────────────────┼──────────
inventory_quantity   | integer
reorder_threshold    | integer
```

---

### **Step 4: Refresh Browser**

1. Go to: http://localhost:3000
2. Hard refresh: **Ctrl+Shift+R**
3. Result: ✅ Products should load with images!

---

## ✅ ALL COLUMNS NEEDED

These are the columns homepage expects:

```
id                  → Already exists ✓
name                → Already exists ✓
tag                 → Already exists ✓
price               → Already exists ✓
sold                → Already exists ✓
stock               → Already exists ✓
featured            → Already exists ✓
glyph               → Already exists ✓
image_url           → Already exists ✓ (we added)
image_alt           → Already exists ✓ (we added)
rarity              → Should exist (from migration)
rating              → Should exist (from migration)
review_count        → Should exist (from migration)
inventory_quantity  → MISSING ❌ (need to add)
reorder_threshold   → OPTIONAL (nice to have)
```

---

## 📋 COMPLETE MIGRATION (If needed)

If you want to run everything at once, use this:

```sql
-- 1. ADD IMAGE FIELDS
ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url TEXT;
ALTER TABLE products ADD COLUMN IF NOT EXISTS image_alt TEXT;
ALTER TABLE products ADD COLUMN IF NOT EXISTS image_description TEXT;

-- 2. ADD RATING FIELDS
ALTER TABLE products ADD COLUMN IF NOT EXISTS rarity TEXT DEFAULT 'common';
ALTER TABLE products ADD COLUMN IF NOT EXISTS rating DECIMAL(3,1) DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS review_count INT DEFAULT 0;

-- 3. ADD INVENTORY FIELDS
ALTER TABLE products ADD COLUMN IF NOT EXISTS inventory_quantity INT DEFAULT 50;
ALTER TABLE products ADD COLUMN IF NOT EXISTS reorder_threshold INT DEFAULT 10;

-- 4. CREATE INDEXES
CREATE INDEX IF NOT EXISTS idx_products_rarity ON products(rarity);
CREATE INDEX IF NOT EXISTS idx_products_rating ON products(rating DESC);
CREATE INDEX IF NOT EXISTS idx_products_image_url ON products(image_url);

-- 5. VERIFY
-- SELECT COUNT(*) FROM products;
-- SELECT DISTINCT column_name FROM information_schema.columns WHERE table_name = 'products' ORDER BY column_name;
```

Then click: **RUN ▶️**

---

## 🎯 QUICK FIX (Minimal)

If you just want to fix the error immediately:

```sql
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS inventory_quantity INT DEFAULT 50,
ADD COLUMN IF NOT EXISTS reorder_threshold INT DEFAULT 10;
```

Click: **RUN ▶️**

Then refresh browser and check!

---

## ✅ DONE!

After running SQL and refreshing browser:

1. ✅ Error should disappear
2. ✅ Products should load
3. ✅ Images should display
4. ✅ All features working

---

**Next:** Hard refresh browser at http://localhost:3000 🎉
