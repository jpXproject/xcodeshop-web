# 🖼️ Display Header Image on Website

## ✅ What I Just Did

Created `HeroSection.jsx` component yang menampilkan header image dengan:
- ✅ Gradient overlay
- ✅ Title, subtitle, description
- ✅ CTA buttons
- ✅ Stats display
- ✅ Smooth animations

---

## 🎯 3 Steps to Show Header Image

### **Step 1: Get Header Image URL from Supabase**

```
1. Go: https://app.supabase.com
2. Storage → headers bucket
3. Find header image you uploaded
4. Click image → Copy public URL

Example URL:
https://xyzabc123.supabase.co/storage/v1/object/public/headers/1721603215234-hero-banner.jpg
```

### **Step 2: Paste URL in Code**

File: `app/page.jsx`

Find this line (around line 90):
```javascript
<HeroSection
  imageUrl="https://xyzabc123.supabase.co/storage/v1/object/public/headers/your-header-image.jpg"
  //      ↑ REPLACE THIS WITH YOUR URL
```

Replace dengan URL dari Step 1:
```javascript
<HeroSection
  imageUrl="https://xyzabc123.supabase.co/storage/v1/object/public/headers/1721603215234-hero-banner.jpg"
  //      ↑ YOUR ACTUAL HEADER IMAGE URL
```

### **Step 3: Refresh Browser**

```
Browser: http://localhost:3000
F5 atau Ctrl+R

Result: Header image seharusnya muncul! ✨
```

---

## 📁 File Changes

### **New Component Created**
```
components/ui/HeroSection.jsx (108 lines)
- Displays header image with overlay
- CTA buttons
- Stats display
- Responsive design
```

### **Updated Files**
```
app/page.jsx
- Added import for HeroSection
- Replaced old hero section with new HeroSection component
- Removed old static hero section
```

---

## 🎯 How to Get Image URL

### **Easy Method (Copy from Supabase)**

```
1. Supabase Dashboard:
   https://app.supabase.com

2. Storage → headers bucket

3. Find image → Click

4. Top right area, button "Copy public URL"

5. URL copied to clipboard!
```

**Visual:**
```
Storage → headers bucket:

Files:
┌──────────────────────────────────────┐
│ 1721603215234-hero-banner.jpg        │
│ Size: 250 KB                         │
│ [Copy public URL] ← Click here       │
│ Modified: 10 min ago                 │
└──────────────────────────────────────┘
```

### **Manual Method (Build URL)**

If no copy button, build manually:

```
Format:
https://[PROJECT-ID].supabase.co/storage/v1/object/public/[BUCKET]/[FILENAME]

Example:
https://xyzabc123.supabase.co/storage/v1/object/public/headers/1721603215234-hero-banner.jpg
                ↑                                                ↑
          Your project ID                                 Your filename
```

---

## 🎨 Customize HeroSection

### **Change Title/Subtitle**

```javascript
<HeroSection
  imageUrl="https://..." // Your URL
  title="🐟 Fish It Items & 💎 Robux"  // Change this
  subtitle="Terpercaya & Aman"          // Change this
  description="Belanja item..."         // Change this
/>
```

### **Change CTA Buttons**

```javascript
<HeroSection
  imageUrl="https://..."
  cta1={{
    label: '🛒 Belanja Sekarang',  // Button text
    action: () => { /* do something */ }  // Button click action
  }}
  cta2={{
    label: '📍 Lacak Pesanan',
    action: () => window.location.href = '/track'
  }}
/>
```

### **Change Height**

```javascript
<HeroSection
  imageUrl="https://..."
  height="400px"   // Change this (default: 500px)
/>
```

---

## 🎯 Complete Example

```javascript
// app/page.jsx

<HeroSection
  imageUrl="https://xyzabc123.supabase.co/storage/v1/object/public/headers/1721603215234-hero-banner.jpg"
  title="🐟 Fish It Items & 💎 Robux"
  subtitle="Terpercaya & Aman"
  description="Belanja item favorit dengan harga terbaik. Proses cepat, aman, dan terpercaya sejak 2023."
  cta1={{
    label: '🛒 Belanja Sekarang',
    action: () => {
      document.querySelector('[data-scroll-target="products"]')?.scrollIntoView({ behavior: 'smooth' });
    },
  }}
  cta2={{
    label: '📍 Lacak Pesanan',
    action: () => window.location.href = '/track',
  }}
  height="500px"
/>
```

---

## 📊 What HeroSection Shows

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  🎉 (Icon)                                      │
│                                                 │
│  🐟 Fish It Items & 💎 Robux                   │
│  Terpercaya & Aman (gradient text)             │
│                                                 │
│  Belanja item favorit... (description)         │
│                                                 │
│  [🛒 Belanja Sekarang] [📍 Lacak Pesanan]     │
│                                                 │
│  Pelanggan 5K+ | Produk 39+ | Rating 4.9⭐    │
│                                                 │
│  (Header image in background with overlay)    │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## 🧪 Testing

### **After Pasting URL**

```
1. Save file (Ctrl+S)
   Dev server auto-recompiles

2. Refresh browser (F5)
   Should see header image! ✨

3. Check:
   - Image visible? ✓
   - Overlay looks good? ✓
   - Text readable? ✓
   - Buttons clickable? ✓
   - Responsive on mobile? ✓
```

### **If Image Not Showing**

```
1. Check URL is correct:
   - Copy from Supabase again
   - Paste correctly in code

2. Check image exists:
   - Open URL in browser
   - Should show image

3. Check NetworkTab (F12):
   - See 200 OK status
   - See image loading
   - Look for 404 errors

4. Hard refresh:
   Ctrl + Shift + R
```

---

## 🎬 Step-by-Step Video (If Needed)

```
1. Open Supabase (30 sec)
2. Copy image URL (30 sec)
3. Paste in app/page.jsx (1 min)
4. Save & refresh (1 min)
5. See header image on website! ✨ (instant)

TOTAL: 3 minutes
```

---

## 📝 Quick Reference

| Item | Action |
|------|--------|
| Component | `HeroSection.jsx` (new) |
| Used in | `app/page.jsx` |
| Props | imageUrl, title, subtitle, cta1, cta2, height |
| Default height | 500px |
| Image source | Supabase Storage (headers bucket) |

---

## 💡 Pro Tips

```
✓ Can upload multiple header images
  Use different URLs for different campaigns

✓ Can change image without rebuilding
  Just paste new URL → refresh browser

✓ Can customize text per campaign
  Same component, different text

✓ Image scales responsive
  Mobile: full width, full height (object-fit: cover)
  Desktop: same as above

✓ Overlay darkens image for readability
  Gradient overlay: 70% dark → 50% dark → 70% dark
```

---

## ✨ Result

After 3 simple steps, you'll have:

```
✅ Header image displays on website
✅ Responsive design (mobile, tablet, desktop)
✅ Gradient overlay for text readability
✅ CTA buttons functional
✅ Stats displayed
✅ Production ready
✅ Easy to customize
```

---

## 🚀 Next

1. **Get URL** from Supabase (1 min)
2. **Paste URL** in app/page.jsx (1 min)
3. **Refresh browser** (instant)
4. **See header image!** ✨

**Total time: 3 minutes!**

---

**Need help with URL?** → See "How to Get Image URL" section above
**Need to customize?** → See "Customize HeroSection" section above
**Testing?** → See "Testing" section above
