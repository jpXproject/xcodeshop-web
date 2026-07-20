# 🪣 Setup Supabase Storage Buckets - Complete Guide

## Error Message Explained

```
❌ StorageApiError: Bucket not found

Meaning: Supabase Storage bucket "products" atau "headers" belum ada

Solution: Create buckets sekarang (5 menit)
```

---

## 🎯 What We Need to Create

```
Supabase Storage:
├─ Bucket: "products"  (Public) ← For product images
├─ Bucket: "headers"   (Public) ← For banners
└─ Files uploaded via admin tool
```

---

## 📋 Prerequisites

```
✅ Supabase project sudah ada
✅ Punya Supabase account
✅ .env.local sudah configured dengan:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
```

If not punya, lihat `.env.example` di project folder.

---

## 🚀 **STEP-BY-STEP - 5 MINUTES**

### **Step 1: Open Supabase Dashboard** (30 sec)

```
1. Open browser
2. Go to: https://app.supabase.com
3. Login dengan akun Anda
4. Pilih project (contoh: "xcodeshop")
```

**Screenshot:**
```
┌──────────────────────────────────────┐
│ Supabase Dashboard                   │
├──────────────────────────────────────┤
│                                      │
│ My Projects:                         │
│ ├─ xcodeshop ← Click here           │
│ ├─ other-project                    │
│ └─ ...                              │
│                                      │
└──────────────────────────────────────┘
```

---

### **Step 2: Navigate to Storage** (30 sec)

**Location 1 - Left Sidebar:**
```
Sidebar menu:
├─ Dashboard
├─ SQL Editor
├─ Storage ← CLICK HERE
│   ├─ Buckets
│   └─ Policies
├─ Auth
└─ ...
```

**Location 2 - Direct URL:**
```
Go directly to:
https://app.supabase.com/project/[PROJECT-ID]/storage/buckets

(Replace [PROJECT-ID] dengan project ID Anda)
```

**Screenshot:**
```
┌──────────────────────────────────────┐
│ Storage                              │
├──────────────────────────────────────┤
│                                      │
│ [Buckets] [Policies]                 │
│                                      │
│ Your Buckets:                        │
│                                      │
│ [+ Create new bucket]                │
│                                      │
│ (Empty state - belum ada bucket)     │
│                                      │
└──────────────────────────────────────┘
```

---

### **Step 3: Create Bucket "products"** (2 min)

**Click: Create new bucket**

```
Form yang muncul:

Bucket name: [products____________]
              ^-- Type: products

Privacy:
  ☑ Public    ← MUST CHECK THIS!
  ☐ Private

[Cancel]  [Create bucket]
```

**Important:** 
```
✅ Name: products (lowercase, no spaces)
✅ Public: CHECKED (untuk public access)
❌ Private: DON'T check
```

**Screenshot:**
```
┌──────────────────────────────────────┐
│ Create a new bucket                  │
├──────────────────────────────────────┤
│                                      │
│ Bucket name: *                       │
│ [products                          ]│
│                                      │
│ Privacy: *                           │
│ ☑ Public                             │
│ ☐ Private                            │
│                                      │
│ [Cancel]  [Create bucket]            │
│                                      │
└──────────────────────────────────────┘
```

**After clicking "Create bucket":**
```
✅ Bucket "products" created
   → Automatically navigates to bucket view
   → Shows empty bucket
   → Upload area visible
```

---

### **Step 4: Create Bucket "headers"** (2 min)

**Back to Buckets list:**
```
1. Click: "Buckets" breadcrumb
   (or go back to Storage)

2. Click: "Create new bucket" again

3. Fill form:
   Bucket name: headers
   Privacy: ☑ Public

4. Click: "Create bucket"
```

---

### **Step 5: Verify Both Buckets** (30 sec)

**Storage → Buckets page should show:**

```
Your Buckets:

├─ products
│  └─ Public
│
└─ headers
   └─ Public
```

**Visual:**
```
┌──────────────────────────────────────┐
│ Buckets                              │
├──────────────────────────────────────┤
│                                      │
│ [+ Create new bucket]                │
│                                      │
│ Bucket name   Privacy    Created     │
│ ─────────────────────────────────    │
│ products      🔓 Public  10 min ago  │
│ headers       🔓 Public  5 min ago   │
│                                      │
└──────────────────────────────────────┘
```

**✅ If both buckets showing → DONE! Ready to upload!**

---

## ✅ Verification Checklist

After creating buckets, verify:

- [ ] Opened https://app.supabase.com
- [ ] Logged in successfully
- [ ] Selected correct Supabase project
- [ ] Navigated to Storage → Buckets
- [ ] Bucket "products" created (Public)
- [ ] Bucket "headers" created (Public)
- [ ] Both buckets visible in list
- [ ] Both marked as "Public" (🔓 icon)

---

## 🔐 Security Settings (Optional But Recommended)

### Set Bucket Policies

**For public read access (images can be viewed by anyone):**

```
1. Click bucket: "products"
2. Go to: Policies tab
3. Click: "New policy"
4. Select: "For queries with SELECT"
5. Target roles: Public
6. Policy expression: TRUE (allow all)
7. Save

Result: Anyone can view images, no one can upload except authenticated
```

**Visual:**
```
Storage
├─ Buckets
│  └─ products
│     ├─ Contents (empty)
│     └─ Policies ← Click here
│        
└─ New policy form:
   For operations: SELECT
   On bucket: products
   As roles: Public (authenticated, anon)
   Using expression: TRUE
   
   [Save]
```

---

## 🧪 Test Upload via Admin Panel

### **After creating buckets:**

```
1. Browser: http://localhost:3000/admin/upload-image

2. Select: 📦 Produk

3. Upload: 
   - Drag & drop PNG/JPG
   - Or click to browse

4. Should work now!
   No more "Bucket not found" error ✅

5. After upload:
   - URL akan muncul
   - Click Copy
   - URL sudah siap dipaste di database
```

---

## 🐛 Troubleshooting

### Error: "Bucket not found"

**Solution:**
```
1. ✅ Verify both buckets created in Supabase
2. ✅ Verify buckets are PUBLIC (not private)
3. ✅ Verify .env.local has correct credentials
4. ✅ Hard refresh browser: Ctrl + Shift + R
5. ✅ Restart dev server: npm run dev
```

### Error: "Permission denied"

**Solution:**
```
1. Check bucket Privacy setting: should be "Public"
2. If Private: Edit bucket → Change to Public → Save
3. Check Supabase token in .env.local is valid
4. Try again
```

### Can't see Storage menu

**Solution:**
```
1. Make sure logged in to Supabase
2. Make sure project selected
3. Try refresh: F5
4. Direct URL: https://app.supabase.com/project/[ID]/storage/buckets
```

### Buckets created but upload still fails

**Solution:**
1. Check bucket is PUBLIC:
   ```
   Storage → Buckets → products → Settings
   Privacy should be: Public (🔓)
   ```

2. Check .env.local credentials:
   ```
   Supabase Dashboard → Settings → API
   Copy: NEXT_PUBLIC_SUPABASE_URL
   Copy: NEXT_PUBLIC_SUPABASE_ANON_KEY
   Paste to .env.local
   ```

3. Restart dev server:
   ```
   Terminal: Ctrl + C (stop)
   Terminal: npm run dev (restart)
   ```

---

## 📁 What Happens After Upload

### File Structure in Supabase Storage

```
Supabase Storage:
├─ Bucket: products
│  ├─ 1721603215234-product-1.png
│  ├─ 1721603215750-product-2.jpg
│  └─ ... (uploaded files)
│
└─ Bucket: headers
   ├─ 1721603215900-hero-banner.jpg
   └─ ... (uploaded files)
```

### Public URL Generated

```
Format:
https://[PROJECT-ID].supabase.co/storage/v1/object/public/[BUCKET]/[FILENAME]

Example:
https://xyzabc123.supabase.co/storage/v1/object/public/products/1721603215234-product-1.png
```

### Update Database

```
After getting URL from upload tool:

SQL:
UPDATE products 
SET image_url = 'https://xyzabc123.supabase.co/storage/v1/object/public/products/1721603215234-product-1.png'
WHERE id = 1;

Or via Supabase Dashboard:
- Open products table
- Find product
- Paste URL in image_url column
- Save
```

---

## ✨ After Buckets Ready

### Next Steps

1. **Test Admin Upload Tool:**
   ```
   http://localhost:3000/admin/upload-image
   Upload 1-2 test images
   ```

2. **Copy URLs:**
   ```
   From admin tool → Copy button
   ```

3. **Update Database:**
   ```
   Paste URL in product image_url column
   ```

4. **Verify in Browser:**
   ```
   http://localhost:3000
   Scroll to carousel
   Should see images ✨
   ```

---

## 🎓 FAQ

**Q: Do I need to create buckets for each environment?**
```
A: No, one set of buckets works for both dev & production
   Same bucket can be used
```

**Q: Can I change bucket name later?**
```
A: No, bucket name is permanent
   But you can create new bucket and migrate files
```

**Q: What's the difference between Public and Private?**
```
A: Public: Anyone can view files (images load in browsers)
   Private: Only authenticated users can access

For product images: Use PUBLIC ✅
For admin files: Use PRIVATE
```

**Q: How much storage do I get?**
```
A: Supabase free tier: 1 GB per project
   Plenty for product images!
   
Pricing: ~$5/month per GB after
```

**Q: Do I need to set policies manually?**
```
A: No, Public buckets auto-allow read access
   Policies are for advanced control (optional)
```

---

## 🚀 You're Ready!

After completing these steps:

✅ Supabase Storage buckets created
✅ Both marked as Public
✅ Ready for admin upload tool
✅ Ready to upload PNG/JPG images
✅ Ready to see carousel with real images!

**Next:** Go to admin tool and upload images! 🎉

---

**Time to complete:** 5 minutes
**Difficulty:** Easy
**Result:** Storage ready for production! ✨
