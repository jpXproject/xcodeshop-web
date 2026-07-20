# 🆘 Fix: "Bucket not found" Error - 5 Minutes

## ❌ Error You're Seeing

```
[browser] ❌ Upload error: StorageApiError: Bucket not found
(components/admin/ImageUploader.jsx:159:15)
```

## ✅ What to Do RIGHT NOW

### **Paling Cepat - 3 Menit**

```
1. Open: https://app.supabase.com
2. Select project: xcodeshop
3. Left menu: Storage → Buckets
4. Click: Create new bucket
   Name: products
   Privacy: ☑ Public
   Create ✓
5. Click: Create new bucket again
   Name: headers
   Privacy: ☑ Public
   Create ✓
6. Refresh browser: http://localhost:3000/admin/upload-image
7. Try upload again ✅
```

---

## 📸 Screenshots

### **Supabase Dashboard - Create Bucket**

```
┌─ Supabase ─────────────────────────────────┐
│                                            │
│ Left Menu:                                 │
│ ├─ Storage ← Click                        │
│ │  ├─ Buckets ← Click                    │
│ │  └─ Policies                           │
│                                            │
│ Main Area:                                 │
│ ┌────────────────────────────────────────┐│
│ │ Create a new bucket                    ││
│ ├────────────────────────────────────────┤│
│ │ Bucket name: [products_____________]  ││
│ │                                        ││
│ │ Privacy:                               ││
│ │ ☑ Public   ← IMPORTANT!               ││
│ │ ☐ Private                              ││
│ │                                        ││
│ │ [Cancel]  [Create bucket]             ││
│ └────────────────────────────────────────┘│
│                                            │
└────────────────────────────────────────────┘
```

### **After Creating Both Buckets**

```
Storage → Buckets:

Your Buckets:

📦 products    🔓 Public    2 minutes ago
📦 headers     🔓 Public    1 minute ago

← Should look like this ✅
```

---

## 🎯 Step-by-Step

### **Step 1: Login Supabase**

```
1. Browser: https://app.supabase.com
2. Login (jika belum)
3. Select project: xcodeshop
```

### **Step 2: Go to Storage**

```
Click: Storage (left sidebar)
        ↓
Click: Buckets
```

### **Step 3: Create "products" Bucket**

```
1. Click: [Create new bucket]
2. Type: products (lowercase!)
3. Check: ☑ Public (MUST!)
4. Click: Create bucket
5. Wait: Bucket created ✅
```

### **Step 4: Create "headers" Bucket**

```
1. Back to Buckets
2. Click: [Create new bucket]
3. Type: headers
4. Check: ☑ Public
5. Click: Create bucket
6. Wait: Bucket created ✅
```

### **Step 5: Verify Both Exist**

```
Should see:
- products (Public)
- headers (Public)

If yes → Continue!
```

### **Step 6: Test Upload**

```
1. Browser: http://localhost:3000/admin/upload-image
2. Select: 📦 Produk
3. Upload: PNG/JPG
4. Should work now! ✅
```

---

## ✅ Checklist

- [ ] Opened Supabase dashboard
- [ ] Selected project
- [ ] Went to Storage → Buckets
- [ ] Created bucket "products" (Public)
- [ ] Created bucket "headers" (Public)
- [ ] Both buckets visible in list
- [ ] Refreshed browser
- [ ] Tried upload again

---

## 🐛 Still Getting Error?

### **Check 1: Buckets Exist?**

```
Supabase → Storage → Buckets

Should show:
✅ products
✅ headers

If not:
→ Go back to Step 3-4
→ Create buckets again
```

### **Check 2: Buckets are PUBLIC?**

```
Each bucket should show: 🔓 Public

If showing 🔒 Private:
→ Click bucket → Settings
→ Change to Public → Save
```

### **Check 3: Dev Server Running?**

```
Terminal:
npm run dev

Should show:
✓ Ready in XXXms

If not:
→ npm run dev
→ Wait for ready
```

### **Check 4: Browser Cache?**

```
Hard refresh: Ctrl + Shift + R

Then:
→ Try upload again
```

### **Check 5: .env.local Correct?**

```
File: .env.local

Should have:
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx

If missing:
→ Get from Supabase Settings → API
→ Add to .env.local
→ Restart dev server
```

---

## 💡 Tips

```
✓ Bucket names: lowercase, no spaces
✓ Privacy: Must be "Public" for images
✓ Both buckets needed (products + headers)
✓ One-time setup only (not needed again)
✓ Works for both dev & production
```

---

## 🎉 After Fix

```
1. Admin upload tool works ✅
2. Upload PNG/JPG ✅
3. Get URL automatically ✅
4. Paste in database ✅
5. Carousel shows images ✅
```

---

## 📞 Need Help?

1. Check `SETUP_SUPABASE_STORAGE.md` (full guide)
2. Check `UPLOAD_METHODS_GUIDE.md` (all methods)
3. Verify Supabase credentials in .env.local
4. Restart dev server
5. Try again

---

**Time:** 5 minutes
**Difficulty:** Easy
**Result:** Upload tool ready! 🚀
