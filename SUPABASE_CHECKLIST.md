# ✅ Supabase Setup Checklist

**Date:** July 20, 2026  
**Project:** XCodeShop Phase 2.5  
**Status:** Ready for Configuration

---

## 📋 Pre-Migration Checklist

- [ ] Supabase account active
- [ ] Project created and accessible
- [ ] `.env.local` with correct credentials
- [ ] Can connect to SQL Editor

---

## 🔧 Migration Steps

### **Step 1: Access SQL Editor**
- [ ] Open https://app.supabase.com
- [ ] Login with credentials
- [ ] Select project: xcodeshop-web
- [ ] Click **SQL Editor** in left sidebar
- [ ] Click **New Query**

### **Step 2: Copy Migration SQL**
- [ ] Copy entire SQL from `supabase/migration-phase2-5-images.sql`
- [ ] Paste into SQL Editor
- [ ] Review for any errors

### **Step 3: Execute Migration**
- [ ] Click **RUN** button (▶️)
- [ ] Wait for completion
- [ ] Check for success message: ✅ "Query executed successfully"

### **Step 4: Handle Existing Columns** (if error)
- [ ] Error "Column ... already exists" = OK (safe to ignore)
- [ ] Migration uses `IF NOT EXISTS` for safety
- [ ] Click **RUN** again if needed
- [ ] Should complete successfully

---

## 🔍 Post-Migration Verification

### **Verify 1: New Columns Added**

**Query to run:**
```sql
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'products'
ORDER BY ordinal_position
LIMIT 20;
```

**Expected columns:**
- [ ] `image_url` (text, nullable)
- [ ] `image_alt` (text, nullable)
- [ ] `image_description` (text, nullable)
- [ ] `rarity` (text, not null, default: 'common')
- [ ] `rating` (numeric, not null, default: 0)
- [ ] `review_count` (integer, not null, default: 0)

### **Verify 2: New Tables Created**

**Query to run:**
```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
AND table_name IN ('product_variants', 'product_attributes');
```

**Expected results:**
- [ ] `product_attributes`
- [ ] `product_variants`

### **Verify 3: Categories Exist**

**Query to run:**
```sql
SELECT id, name, slug FROM categories ORDER BY id;
```

**Expected results:**
- [ ] `id: 3, name: "Fish It", slug: "fish-it"`
- [ ] `id: 4, name: "Top Up", slug: "top-up"`

### **Verify 4: Indexes Created**

**Query to run:**
```sql
SELECT indexname FROM pg_indexes
WHERE tablename = 'products'
AND (indexname LIKE '%rarity%' OR indexname LIKE '%rating%' OR indexname LIKE '%image%');
```

**Expected results:**
- [ ] `idx_products_image_url`
- [ ] `idx_products_rating`
- [ ] `idx_products_rarity`

### **Verify 5: RLS Policies Enabled**

Go to **Supabase Dashboard:**
1. [ ] Navigate to **Authentication** → **Policies**
2. [ ] Select **products** table
3. [ ] Verify policies:
   - [ ] SELECT: ✅ Anyone (public read)
   - [ ] INSERT: ✅ Authenticated users
   - [ ] UPDATE: ✅ Authenticated users
   - [ ] DELETE: ✅ (Restricted or disabled)

---

## 📊 Data Verification

### **After Seeding (Run `node scripts/seed-phase2-5.js`)**

**Query to run:**
```sql
SELECT COUNT(*) as total FROM products;
```
- [ ] Result: **38** products

**Query to run:**
```sql
SELECT tag, COUNT(*) as count FROM products GROUP BY tag ORDER BY tag;
```
- [ ] Expected:
  - [ ] `Fish It: 33`
  - [ ] `Top Up: 5`

**Query to run:**
```sql
SELECT stock, COUNT(*) as count FROM products GROUP BY stock;
```
- [ ] Expected:
  - [ ] `ready: 31`
  - [ ] `limited: 7`

**Query to run:**
```sql
SELECT name, price FROM products WHERE name LIKE '%Puffy%';
```
- [ ] Expected: **Puffy Fishy - 75000**

**Query to run:**
```sql
SELECT name, price FROM products WHERE tag = 'Top Up' ORDER BY price;
```
- [ ] Expected: 5 Robux items (50, 100, 200, 500, 1000)

**Query to run:**
```sql
SELECT COUNT(*) as featured FROM products WHERE featured = true;
```
- [ ] Expected: **7** featured products

---

## 🌐 Environment Configuration

### **Check .env.local**

File location: `d:\WEBSITES\xcodeshop-web\.env.local`

Required variables:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxxxxx
```

- [ ] `NEXT_PUBLIC_SUPABASE_URL` set correctly
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` set correctly
- [ ] No typos or extra spaces
- [ ] URL matches Supabase project

**How to find in Supabase:**
1. [ ] Go to **Project Settings** (gear icon)
2. [ ] Click **API** tab
3. [ ] Copy **API URL** → `NEXT_PUBLIC_SUPABASE_URL`
4. [ ] Copy **anon key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. [ ] Save and restart dev server

---

## 🧪 Connection Test

### **Test 1: Seed Data Script**

```bash
node scripts/seed-phase2-5.js
```

- [ ] Script runs without errors
- [ ] Shows: "✅ Found categories: Fish It (3), Top Up (4)"
- [ ] Shows: "✅ Inserted 33 Fish It products"
- [ ] Shows: "✅ Inserted 5 Robux products"
- [ ] Shows: "✅ Phase 2.5 seed completed successfully!"

### **Test 2: Verify Seed Script**

```bash
node scripts/verify-seed.js
```

- [ ] Shows: "✅ Total products in database: 38"
- [ ] Shows: "🐟 Fish It products: 33"
- [ ] Shows: "💎 Top Up/Robux products: 5"
- [ ] Shows: "✅ Data verification complete!"

### **Test 3: Dev Server**

```bash
npm run dev
```

- [ ] Server starts without errors
- [ ] Ready message: "✓ Ready in XXXms"
- [ ] Listening on: http://localhost:3000

### **Test 4: Homepage Loading**

Open browser: http://localhost:3000

- [ ] Homepage loads without errors
- [ ] Hero section displays
- [ ] Product cards visible
- [ ] Products have images (or fallback icons)
- [ ] Product count matches 38
- [ ] No console errors (F12 to check)
- [ ] Filtering works (Fish It / Top Up)
- [ ] Add to cart button clickable
- [ ] Cart persists after page refresh

---

## 🔐 Security Checklist

- [ ] RLS policies enabled on all tables
- [ ] SELECT allowed for public (products, categories)
- [ ] INSERT/UPDATE/DELETE restricted to authenticated users
- [ ] No sensitive data in .env files committed to git
- [ ] API keys not exposed in code
- [ ] Supabase project in production mode

---

## 📱 Client-Side Verification

### **ProductCard Component**

- [ ] Images display with lazy loading
- [ ] Rarity badges show
- [ ] Stock status badges show
- [ ] Star ratings display
- [ ] Price formats correctly (Rp)
- [ ] Hover effects work
- [ ] Buttons functional

### **Homepage**

- [ ] Hero section renders
- [ ] Feature cards display
- [ ] Stats visible
- [ ] Product grid shows 38 items
- [ ] Filtering works
- [ ] Search functional
- [ ] Sorting works

### **Cart Functionality**

- [ ] Add to cart works
- [ ] Cart count updates
- [ ] Cart persists on refresh
- [ ] Can remove items
- [ ] Cart total calculated

---

## 🚀 Pre-Deployment Checklist

### **Database Level**
- [ ] Migration completed
- [ ] All 38 products seeded
- [ ] Categories verified
- [ ] RLS policies configured
- [ ] Indexes created
- [ ] No orphaned data

### **Application Level**
- [ ] Build passes: `npm run build`
- [ ] 0 TypeScript errors
- [ ] All 12 routes generated
- [ ] Dev server working
- [ ] Homepage loads
- [ ] Products displaying
- [ ] No console errors

### **Environment**
- [ ] `.env.local` configured correctly
- [ ] Credentials verified
- [ ] No secrets in git
- [ ] Environment matches production

### **Documentation**
- [ ] SUPABASE_SETUP.md reviewed
- [ ] PHASE2_5_SETUP_GUIDE.md available
- [ ] DEPLOYMENT_GUIDE.md ready
- [ ] LAUNCH_SUMMARY.md complete

---

## ✅ Final Verification

Before marking "Ready for Deployment":

```bash
# 1. Verify database seeded
node scripts/verify-seed.js
# Expected: ✅ 38 products, 33 Fish It, 5 Top Up

# 2. Build production
npm run build
# Expected: ✅ Compiled successfully in ~12s, 0 errors

# 3. Test locally
npm run dev
# Expected: ✅ Ready in ~1.2s, can access http://localhost:3000

# 4. Check homepage
# Expected: ✅ 38 products visible, no errors
```

---

## 📊 Sign-Off

**Supabase Configuration Status:**

- [ ] All checks passed
- [ ] Database ready for production
- [ ] Application connected successfully
- [ ] Ready for deployment

**Date Completed:** ________________  
**Verified By:** ________________

---

## 🆘 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Column already exists | OK! Use `IF NOT EXISTS` - safe to run again |
| Products not showing | Check .env.local, hard refresh browser (Ctrl+Shift+R) |
| Categories not found | Run migration SQL, verify Fish It (id: 3) and Top Up (id: 4) exist |
| Images not loading | Check paths in database, verify /public/products/ folder exists |
| Build fails | Run `npm run build` again, check TypeScript errors |
| Dev server fails | Kill old process: `taskkill /PID xxxx /F`, restart |
| RLS blocking reads | Create SELECT policy for products: `FOR SELECT USING (true)` |

---

**Made with ❤️ by Kiro**  
**Supabase Configuration: Complete**
