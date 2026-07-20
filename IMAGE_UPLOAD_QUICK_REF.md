# ⚡ Image Upload - Quick Reference

## 🎯 TL;DR - 3 Methods

```
METHOD 1: Admin Tool (BEST FOR DAILY USE) ⭐
├─ Go to: http://localhost:3000/admin/upload-image
├─ Drag & drop PNG/JPG
├─ Copy URL
└─ Paste in database ✅

METHOD 2: Bulk Script (BEST FOR BATCH) 
├─ Prepare folder with 50+ images
├─ Run: node scripts/bulk-upload-images.js --folder ./images
├─ Get upload-results.json with all URLs
└─ Batch update database ✅

METHOD 3: Public Folder (BEST FOR TESTING)
├─ Copy PNG/JPG to: /public/products/
├─ Update DB: image_url = '/products/filename.png'
└─ Done instantly ✅
```

---

## 📝 Format & Size

```
✅ PNG   (600x600px) → Product images
✅ JPG   (1920x600px) → Banners  
✅ WebP  (any) → Optimized
❌ SVG   → Only for icons!

Max: 10MB per file
Recommended: 100-500 KB per image (optimize!)
```

---

## 🚀 Quick Start - Admin Tool (5 Min)

```bash
1. npm run dev
2. Open: http://localhost:3000/admin/upload-image
3. Select: 📦 Produk or 🎨 Header
4. Upload: Drag & drop or browse
5. Copy: Click Copy button
6. Paste in DB: UPDATE products SET image_url = '[URL]'
7. Done! ✅
```

---

## 📊 Comparison Table

| | Admin Tool | Bulk Script | Public Folder |
|---|---|---|---|
| Speed | ⚡⚡⚡ | ⚡⚡ | ⚡ |
| Ease | Easy | Medium | Easiest |
| Best For | Daily | Batch | Testing |
| Production Ready | ✅ | ✅ | ❌ |
| Setup Time | 5 min | 10 min | 2 min |

---

## 🛠️ Setup

### Admin Tool (Method 1)
```bash
Dev server sudah running?
→ npm run dev

Go to upload page:
→ http://localhost:3000/admin/upload-image

Done! Langsung bisa upload ✅
```

### Bulk Script (Method 2)
```bash
1. Prepare images folder
2. Make sure .env.local has:
   - NEXT_PUBLIC_SUPABASE_URL
   - SUPABASE_SERVICE_ROLE_KEY

3. Run: node scripts/bulk-upload-images.js --folder ./images
```

### Public Folder (Method 3)
```bash
1. Copy files to: d:\...\public\products\
2. Update DB image_url to: /products/filename.png
3. Done!
```

---

## 📁 File Paths

```
Admin Tool:
→ components/admin/ImageUploader.jsx (component)
→ app/admin/upload-image/page.jsx (page)

Bulk Script:
→ scripts/bulk-upload-images.js

Upload Guide:
→ UPLOAD_METHODS_GUIDE.md (full guide)
→ IMAGE_UPLOAD_QUICK_REF.md (this file)
```

---

## ✅ After Upload

```
1. Copy URL from admin tool or script
2. Update database:
   UPDATE products SET image_url = '[URL]'
   WHERE id = 1;

3. Refresh browser:
   http://localhost:3000

4. Check carousel:
   Should show images ✨

5. Verify Network tab (F12):
   Look for 200 OK status ✅
```

---

## 🐛 Quick Fix

**Images show broken?**
```
1. F12 → Network tab
2. Refresh page
3. Look for 404 errors
4. Check filename is lowercase
5. Verify database image_url
```

**Upload button disabled?**
```
1. Select valid PNG/JPG file
2. File must be < 10MB
3. Wait for previous upload to finish
```

**Can't find upload page?**
```
Check:
1. Dev server running? (npm run dev)
2. Admin page accessible? (http://localhost:3000/admin)
3. Sidebar shows "Upload Gambar"? 
4. Click to go to upload page
```

---

## 💡 Tips

```
✓ Use PNG for products (transparency)
✓ Use JPG for banners (smaller size)
✓ Optimize images before upload
✓ Use kebab-case naming: my-image.png
✓ Keep file < 500 KB if possible
✓ 600x600px for products, 1920x600px for banners
✓ Copy URL from admin tool for accuracy
```

---

## 🎯 Recommended Workflow

**TODAY:**
1. Test admin tool with 1 image
2. Verify upload works
3. Copy URL and test in database

**TOMORROW:**
1. Upload 20-30 product images
2. Update product database
3. Test carousel shows images

**NEXT WEEK:**
1. Batch upload remaining images
2. Setup Supabase Storage optimization
3. Deploy to production

---

**Status:** Ready to upload PNG/JPG! 🚀
**Recommend:** Use Admin Tool (METHOD 1) ✨
