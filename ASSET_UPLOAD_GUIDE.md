# 📸 Asset Upload Guide - XCodeShop

## 🎯 Overview

Ada **3 cara** untuk upload & manage assets (images, icons, etc):

| Cara | Lokasi | Kecepatan | Use Case | Setup |
|------|--------|----------|----------|-------|
| **1** | `/public/` | ⚡ Instant | Quick testing, development | 5 menit |
| **2** | Supabase Storage | 🚀 Production | Live images, CDN | 15 menit |
| **3** | Admin Upload Panel | 📱 Dynamic | User upload, real-time | 30 menit |

---

## 🚀 **CARA 1: Upload ke `/public/` Folder (REKOMENDASI - Mulai Sekarang!)**

### ✅ Cara Paling Cepat untuk Testing

**Folder Structure:**
```
d:\WEBSITES\xcodeshop-web\public\
├── products/                  ← Product images (sudah ada 37!)
│   ├── puffy-fishy.png
│   ├── cosmic-penguin.png
│   ├── 100-robux.png
│   └── ...
├── header/                    ← Header/banner images (NEW)
│   ├── hero-banner.jpg
│   ├── promo-banner.png
│   └── ...
└── assets/                    ← Icons, logos (optional)
    ├── logo.png
    ├── favicon.ico
    └── ...
```

### Step 1: Drag & Drop Images ke Public Folder

**Option A: Menggunakan Windows Explorer**
```
1. Buka folder: d:\WEBSITES\xcodeshop-web\public\
2. Buat folder baru (jika perlu):
   - Klik kanan → New Folder
   - Beri nama: "header" atau "assets"
3. Drag & drop image files:
   - hero-banner.jpg
   - carousel-1.png
   - product-showcase.jpg
   - dst...
4. Wait untuk process selesai
```

**Option B: Menggunakan Terminal PowerShell**
```powershell
# Copy image ke public/header/
Copy-Item "C:\Users\XCODE\Downloads\hero-banner.jpg" -Destination "d:\WEBSITES\xcodeshop-web\public\header\"

# Atau copy multiple files
Copy-Item "C:\Users\XCODE\Downloads\*.jpg" -Destination "d:\WEBSITES\xcodeshop-web\public\header\" -Recurse
```

### Step 2: Update Code untuk Reference Images

**Update PremiumHeader.jsx** (jika mau tambah hero banner):
```javascript
// Tambahkan image background di header
<div
  className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"
  style={{
    backgroundImage: 'url(/header/hero-banner.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    borderRadius: '12px',
    overflow: 'hidden',
  }}
>
  {/* Header content */}
</div>
```

**Update Product Images** (di Supabase):
```sql
-- Update product image URLs untuk match /public/products/ filenames
UPDATE products 
SET image_url = '/products/' || name_slug || '.png'
WHERE id > 0;

-- Contoh: Puffy Fishy → /products/puffy-fishy.png
```

### Step 3: Refresh Browser

```
1. Go to: http://localhost:3000
2. Hard refresh: Ctrl + Shift + R (Windows)
3. Lihat images sudah muncul di carousel & product grid
```

### ✅ Kelebihan Cara 1:
- ⚡ **Instan** - Tidak perlu build ulang
- 📁 **Direct file access** - Easy manage
- 🔄 **Hot reload** - Lihat perubahan real-time
- 💰 **Free** - Tidak ada cost
- 🎨 **Perfect untuk design iteration** - Bisa rapid test

### ❌ Kekurangan:
- 📦 **Bundle size** - Images included di production build
- 🌐 **Tidak bisa CDN** - Lebih lambat untuk scale
- 👤 **Manual only** - Tidak bisa user upload

---

## 🌐 **CARA 2: Supabase Storage (Production-Ready)**

### Langkah Setup (15 menit)

#### Step 1: Create Storage Buckets
```
1. Buka: https://app.supabase.com
2. Select project Anda
3. Storage → Create New Bucket
   
   Bucket 1:
   - Name: "products"
   - Access: Public
   - Create ✓

   Bucket 2:
   - Name: "headers"
   - Access: Public
   - Create ✓
```

#### Step 2: Upload Images via Dashboard
```
1. Storage → products bucket
2. Click "Upload file" atau drag & drop
3. Select images:
   - puffy-fishy.png
   - cosmic-penguin.png
   - 100-robux.png
   - etc...
4. Upload ✓

Ulangi untuk "headers" bucket:
   - hero-banner.jpg
   - carousel-banner.png
```

#### Step 3: Copy Public URLs

```
1. Klik image → Copy public URL
   Format: https://[project-id].supabase.co/storage/v1/object/public/products/puffy-fishy.png

2. Save URLs untuk reference

3. Atau buat helper function:
```

```javascript
// lib/supabase-storage.js
export const getStorageUrl = (bucket, filename) => {
  const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${filename}`;
};

// Usage:
import { getStorageUrl } from '@/lib/supabase-storage';

const productImageUrl = getStorageUrl('products', 'puffy-fishy.png');
// → https://[project-id].supabase.co/storage/v1/object/public/products/puffy-fishy.png
```

#### Step 4: Update Database

```sql
-- Update product image URLs dengan Supabase storage paths
UPDATE products 
SET image_url = CONCAT(
  'https://[project-id].supabase.co/storage/v1/object/public/products/',
  name_slug,
  '.png'
)
WHERE id > 0;

-- Replace [project-id] dengan project ID Anda!
```

#### Step 5: Deploy & Test

```bash
npm run build
npm run dev
# Visit http://localhost:3000
```

### ✅ Kelebihan Cara 2:
- 🚀 **CDN enabled** - Faster delivery
- 📊 **Scalable** - Handle banyak files
- 🔒 **Secure** - Can set access control
- 👤 **User-uploadable** - Bisa implement upload feature
- 🌍 **Global** - Available di mana saja

### ❌ Kekurangan:
- ⏱️ **Setup lebih lama** - Butuh Supabase config
- 💰 **Limited free tier** - ~1GB free storage
- 🔑 **API keys needed** - Lebih complex

---

## 📱 **CARA 3: Admin Upload Panel (DIY)**

### Implementasi Simple Upload Component

```javascript
// components/admin/ImageUploader.jsx
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { COLORS } from '@/lib/tokens';

export default function ImageUploader({ bucket = 'products', onUploadSuccess }) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState('');

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      // Generate unique filename
      const filename = `${Date.now()}-${file.name}`;

      // Upload ke Supabase storage
      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(filename, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) throw error;

      // Get public URL
      const { data: publicData } = supabase.storage
        .from(bucket)
        .getPublicUrl(filename);

      const publicUrl = publicData.publicUrl;
      setUploadedUrl(publicUrl);

      // Callback to parent
      onUploadSuccess?.(publicUrl);

      console.log('✅ Upload berhasil:', publicUrl);
    } catch (err) {
      console.error('❌ Upload error:', err.message);
      alert('Upload gagal: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Upload Input */}
      <div
        className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors hover:bg-opacity-50"
        style={{
          borderColor: COLORS.primary,
          backgroundColor: `${COLORS.primary}10`,
        }}
      >
        <input
          type="file"
          onChange={handleFileSelect}
          disabled={uploading}
          accept="image/*"
          className="hidden"
          id="file-input"
        />
        <label htmlFor="file-input" className="cursor-pointer block">
          <div style={{ color: COLORS.primary, fontSize: '24px' }}>📁</div>
          <p style={{ color: COLORS.text }} className="font-medium mt-2">
            Drag & drop atau klik untuk upload
          </p>
          <p style={{ color: COLORS.textMuted }} className="text-sm mt-1">
            PNG, JPG, GIF sampai 5MB
          </p>
        </label>
      </div>

      {/* Preview */}
      {preview && (
        <div>
          <p style={{ color: COLORS.textMuted }} className="text-xs mb-2">Preview:</p>
          <img
            src={preview}
            alt="Preview"
            className="max-w-xs rounded-lg"
            style={{ maxHeight: '200px' }}
          />
        </div>
      )}

      {/* Upload Button */}
      {preview && (
        <button
          onClick={(e) => {
            const input = document.getElementById('file-input');
            const file = input.files[0];
            handleUpload({ target: { files: [file] } });
          }}
          disabled={uploading}
          className="w-full py-2 rounded-lg font-medium transition-all"
          style={{
            background: COLORS.primary,
            color: 'white',
            opacity: uploading ? 0.6 : 1,
            cursor: uploading ? 'not-allowed' : 'pointer',
          }}
        >
          {uploading ? '⏳ Uploading...' : '✅ Upload'}
        </button>
      )}

      {/* Uploaded URL */}
      {uploadedUrl && (
        <div
          className="p-4 rounded-lg"
          style={{ background: `${COLORS.primary}20` }}
        >
          <p style={{ color: COLORS.textMuted }} className="text-xs mb-1">URL:</p>
          <code
            className="text-xs break-all"
            style={{ color: COLORS.primary }}
          >
            {uploadedUrl}
          </code>
          <button
            onClick={() => {
              navigator.clipboard.writeText(uploadedUrl);
              alert('✅ Copied to clipboard!');
            }}
            className="ml-2 text-xs px-2 py-1 rounded"
            style={{ background: COLORS.secondary, color: 'white' }}
          >
            Copy
          </button>
        </div>
      )}
    </div>
  );
}
```

### Usage di Admin Page:

```javascript
// app/admin/products/page.jsx
import ImageUploader from '@/components/admin/ImageUploader';

export default function AdminProducts() {
  const handleUploadSuccess = (url) => {
    console.log('Image uploaded:', url);
    // Bisa update product di database dengan URL ini
  };

  return (
    <div>
      <h2>Upload Product Image</h2>
      <ImageUploader
        bucket="products"
        onUploadSuccess={handleUploadSuccess}
      />
    </div>
  );
}
```

---

## 📋 **Quick Reference - Current Setup**

### ✅ Existing Product Images (37 files)
```
/public/products/
├── puffy-fishy.png
├── cosmic-penguin.png
├── 100-robux.png
├── 50-robux.png
├── 1000-robux.png
├── aero-egg-x1.png
├── arctic-egg-x1.png
├── blossom-compressor.png
├── ... (and 29 more)
```

### 📁 Folder Structure untuk Tambahan

```
/public/
├── products/               ← Product images (37 files ✅)
├── header/                ← Header banners (create now)
│   ├── hero-banner.jpg
│   ├── carousel-banner.png
│   └── promo-banner.jpg
├── assets/                ← Icons & logos (optional)
│   ├── logo.png
│   ├── icon-fish.svg
│   └── icon-robux.svg
└── backgrounds/           ← BG patterns (optional)
    ├── pattern-dark.png
    └── gradient.svg
```

---

## 🎯 **RECOMMENDED WORKFLOW untuk Testing UI**

### Day 1: Quick Visual Test (Sekarang!)
```
1. Create /public/header/ folder ✅
2. Copy sample hero banner ke /public/header/ 
3. Update PremiumHeader untuk pakai hero banner image
4. Refresh browser → lihat hasil real-time
5. Iterate design based on visual feedback
```

### Day 2-3: Production Setup
```
1. Setup Supabase Storage buckets
2. Upload all product images
3. Update database image_urls
4. Test carousel dengan real images
5. Deploy ke production
```

### Day 4+: User Upload Feature
```
1. Implement ImageUploader component
2. Add to admin panel
3. Allow user upload
4. Store URLs di database
5. Serve via CDN
```

---

## 🔗 **File Paths Reference**

| File | Path | URL |
|------|------|-----|
| Product Image | `/public/products/puffy-fishy.png` | `/products/puffy-fishy.png` |
| Header Banner | `/public/header/hero.jpg` | `/header/hero.jpg` |
| Icon | `/public/assets/logo.png` | `/assets/logo.png` |
| Supabase Image | (cloud) | `https://[project].supabase.co/storage/v1/object/public/products/file.png` |

---

## ⚠️ **Important Notes**

1. **File Size:** Keep under 2MB per image (optimize!)
2. **Format:** PNG for transparency, JPG for photos
3. **Naming:** Use kebab-case (my-image.png, not My Image.png)
4. **Caching:** Browser cache images - clear if needed (Ctrl+Shift+Delete)
5. **Responsive:** Images auto-scale via CSS

---

## 🎓 **Next Steps**

**Recommended untuk Anda:**

✅ **Step 1:** Copy sample header images ke `/public/header/`
✅ **Step 2:** Update ProductCard atau PremiumHeader untuk reference `/header/` images
✅ **Step 3:** Refresh dan lihat di browser
✅ **Step 4:** Iterate UI design berdasarkan visual
✅ **Step 5:** Lanjut ke Supabase Storage untuk production

---

**Need Help?**
- Check image paths di browser DevTools (F12 → Network tab)
- Check console for errors
- Verify file exists in folder
- Try Ctrl+Shift+R untuk hard refresh cache

**Status:** Ready to upload! 🚀
