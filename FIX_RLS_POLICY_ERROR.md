# 🔓 Fix RLS Policy Error - Storage Upload

## Error Message

```
❌ StorageApiError: new row violates row-level security policy
(components/admin/ImageUploader.jsx:159:15)
```

## What This Means

```
RLS (Row-Level Security) Policy is blocking uploads
Need to: Allow public uploads via RLS policy
Fix time: 2 minutes
```

---

## ⚡ Quick Fix (2 Min)

### **Step 1: Open Supabase Storage Policies**

```
1. Browser: https://app.supabase.com
2. Select your project
3. Left menu: Storage → Policies
```

**Visual:**
```
Supabase Dashboard:
├─ Storage
│  ├─ Buckets
│  └─ Policies ← CLICK HERE
```

---

### **Step 2: Create INSERT Policy for "products"**

```
Click: [+ New policy]

Form appears:

┌─────────────────────────────────────┐
│ Create new policy                   │
├─────────────────────────────────────┤
│                                     │
│ For operations on bucket: *         │
│ [products                        ▼] │
│                                     │
│ Operation: *                        │
│ [INSERT                          ▼] │
│                                     │
│ As (target roles): *                │
│ ☑ anon                              │
│ ☑ authenticated                     │
│ ☐ service_role                      │
│                                     │
│ Using expression (if any): *        │
│ [TRUE                              ]│
│                                     │
│ Create ✓                            │
│                                     │
└─────────────────────────────────────┘

FILL:
✅ Bucket: products
✅ Operation: INSERT
✅ Target roles: anon (check) + authenticated (check)
✅ Expression: TRUE
✅ Click: Create policy
```

---

### **Step 3: Create INSERT Policy for "headers"**

```
Repeat Step 2:
✅ Bucket: headers
✅ Operation: INSERT
✅ Target roles: anon + authenticated
✅ Expression: TRUE
✅ Create policy
```

---

### **Step 4: Create SELECT Policy for Both (Optional but Recommended)**

For reading images:

```
[+ New policy]

FILL:
✅ Bucket: products
✅ Operation: SELECT
✅ Target roles: anon (MUST check - for public read)
✅ Expression: TRUE
✅ Create policy

REPEAT for headers:
✅ Bucket: headers
✅ Operation: SELECT
✅ Create policy
```

---

### **Step 5: Verify Policies Created**

```
Storage → Policies page should show:

Bucket: products
├─ INSERT policy (anon, authenticated) ✅
├─ SELECT policy (anon) ✅

Bucket: headers
├─ INSERT policy (anon, authenticated) ✅
├─ SELECT policy (anon) ✅

If all 4 policies showing → Done! ✅
```

---

### **Step 6: Test Upload Again**

```
1. Browser: http://localhost:3000/admin/upload-image
2. Select: 📦 Produk
3. Upload: PNG/JPG
4. Should work now! ✅
```

---

## 📋 Complete Checklist

```
Policies to Create:
- [ ] products INSERT (anon + authenticated)
- [ ] products SELECT (anon)
- [ ] headers INSERT (anon + authenticated)
- [ ] headers SELECT (anon)

Then Test:
- [ ] Opened admin upload page
- [ ] Uploaded test image
- [ ] Got URL successfully ✅
- [ ] No RLS error!
```

---

## 🎯 All RLS Policies You Need

### **For "products" Bucket**

**Policy 1: INSERT (allow uploads)**
```
Operation: INSERT
Target roles: anon, authenticated
Expression: TRUE
Purpose: Allow anyone to upload files
```

**Policy 2: SELECT (allow viewing)**
```
Operation: SELECT
Target roles: anon
Expression: TRUE
Purpose: Allow anyone to view/download files
```

---

### **For "headers" Bucket**

**Policy 3: INSERT (allow uploads)**
```
Operation: INSERT
Target roles: anon, authenticated
Expression: TRUE
Purpose: Allow anyone to upload banners
```

**Policy 4: SELECT (allow viewing)**
```
Operation: SELECT
Target roles: anon
Expression: TRUE
Purpose: Allow anyone to view banners
```

---

## 📸 Step-by-Step Screenshots

### **Location: Storage → Policies**

```
┌──────────────────────────────────────────┐
│ Storage                                  │
├──────────────────────────────────────────┤
│                                          │
│ [Buckets]  [Policies] ← Active tab      │
│                                          │
│ Products bucket                          │
│ ┌──────────────────────────────────────┐ │
│ │ [+ New policy]                       │ │
│ │                                      │ │
│ │ No policies yet                      │ │
│ └──────────────────────────────────────┘ │
│                                          │
│ Headers bucket                           │
│ ┌──────────────────────────────────────┐ │
│ │ [+ New policy]                       │ │
│ │                                      │ │
│ │ No policies yet                      │ │
│ └──────────────────────────────────────┘ │
│                                          │
└──────────────────────────────────────────┘
```

### **New Policy Form**

```
┌──────────────────────────────────────────┐
│ Create new policy                        │
├──────────────────────────────────────────┤
│                                          │
│ For operations on bucket: *              │
│ [products ▼]                             │
│ (select dropdown)                        │
│                                          │
│ Operation: *                             │
│ [INSERT ▼]                               │
│ (select dropdown)                        │
│                                          │
│ As (target roles): *                     │
│ ☑ anon          ← Check                  │
│ ☑ authenticated ← Check                  │
│ ☐ service_role                           │
│                                          │
│ Using expression (if any): *             │
│ [TRUE_______________________________]     │
│                                          │
│ [Cancel]  [Create policy]  ← Click      │
│                                          │
└──────────────────────────────────────────┘
```

---

## ✅ After Creating All 4 Policies

### **Policies List Should Show**

```
Storage → Policies page:

Products bucket:
✓ INSERT - anon, authenticated - TRUE
✓ SELECT - anon - TRUE

Headers bucket:
✓ INSERT - anon, authenticated - TRUE
✓ SELECT - anon - TRUE

Total: 4 policies created ✅
```

---

## 🧪 Test Upload

### **Admin Tool**

```
1. Go to: http://localhost:3000/admin/upload-image

2. Select: 📦 Produk

3. Drag & drop PNG/JPG

4. Click: Upload Image

Expected result:
✅ File uploads
✅ Progress bar shows 100%
✅ Success message appears
✅ URL appears
✅ Copy button works
```

---

## 🐛 Troubleshooting

### **Still Getting RLS Error?**

**Check 1: Policies Created?**
```
Storage → Policies
Should show 4 policies total

If not:
→ Go back to "Policies" tab
→ Create missing policies
→ Refresh page (F5)
```

**Check 2: Policies Using TRUE Expression?**
```
Each policy should have:
Using expression: TRUE

If blank:
→ Edit policy
→ Add: TRUE
→ Save
```

**Check 3: Target Roles Include "anon"?**
```
INSERT policies need:
✓ anon (checked)
✓ authenticated (checked)

If not checked:
→ Edit policy
→ Check both
→ Save
```

**Check 4: Browser Cache?**
```
Hard refresh: Ctrl + Shift + R
Try upload again
```

**Check 5: Dev Server?**
```
Terminal: npm run dev
Should say: ✓ Ready in XXXms

If not:
→ npm run dev
→ Wait for ready
→ Try again
```

---

## 📚 What is RLS?

```
RLS = Row-Level Security

Purpose:
- Control who can read/write data
- Fine-grained access control
- Security feature

For Storage:
- Can restrict file uploads
- Can restrict file downloads
- Can allow anonymous uploads (our case)

Our Setting:
- Allow anonymous (anon) to INSERT/SELECT
- Allow authenticated to INSERT
- Expression TRUE = No additional conditions
```

---

## 🔐 Security Note

```
Our policy (TRUE):
- Allows anyone to upload
- Allows anyone to download
- Good for public product images ✅

If you want restrictions later:
- Can change expression to check user ID
- Can limit file size
- Can limit to specific roles
```

---

## 📊 Policy Examples

### **Current (What We're Using)**

```
INSERT on products
As: anon, authenticated
Using: TRUE

Meaning: Anyone can upload to products bucket
Security: Public, no restrictions
Use case: Product images (public catalog)
```

### **Alternative: Authenticated Only**

```
INSERT on products
As: authenticated
Using: TRUE

Meaning: Only logged-in users can upload
Security: More restricted
Use case: User-generated content
```

### **Advanced: User-Specific**

```
INSERT on products
As: authenticated
Using: (auth.uid() = created_by_user_id)

Meaning: Only upload own files
Security: Most restricted
Use case: Personal storage
```

---

## 🚀 After RLS Fixed

```
✅ Can upload PNG/JPG
✅ Admin tool works
✅ URLs auto-generated
✅ Carousel shows images ✨
✅ Ready for production
```

---

## ✨ Summary

**Problem:** RLS policy blocked uploads

**Solution:** Add INSERT + SELECT policies to both buckets

**Time:** 2 minutes

**Result:** Upload tool works! 🎉

---

## 🎯 Exact Steps Again (Quick Reference)

```
1. Go: https://app.supabase.com → Storage → Policies

2. Create 4 policies:
   ✓ products INSERT (anon + authenticated, TRUE)
   ✓ products SELECT (anon, TRUE)
   ✓ headers INSERT (anon + authenticated, TRUE)
   ✓ headers SELECT (anon, TRUE)

3. Test: http://localhost:3000/admin/upload-image

4. Done! ✅
```

---

**Status:** Ready to upload! 🚀
