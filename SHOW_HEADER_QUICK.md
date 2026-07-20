# ⚡ Show Header Image - 3 Minutes

## What's Already Done ✅

```
✅ HeroSection component created
✅ Integrated into app/page.jsx
✅ Build verified (0 errors)
✅ Just need: Paste header image URL
```

---

## 3 Simple Steps

### **Step 1: Get URL from Supabase** (1 min)

```
1. Go: https://app.supabase.com
2. Storage → headers bucket
3. Find image you uploaded
4. Click image
5. Copy public URL (button at top)

URL akan terlihat seperti:
https://xyzabc123.supabase.co/storage/v1/object/public/headers/1721603215234-hero.jpg
```

### **Step 2: Paste URL in Code** (1 min)

```
File: app/page.jsx

Find line ~90:
imageUrl="https://xyzabc123.supabase.co/storage/v1/object/public/headers/your-header-image.jpg"

Replace dengan URL dari Step 1:
imageUrl="https://xyzabc123.supabase.co/storage/v1/object/public/headers/1721603215234-hero.jpg"

Save: Ctrl+S
```

### **Step 3: Refresh Browser** (1 min)

```
Browser: http://localhost:3000
F5 atau Ctrl+R

Result: Header image muncul! ✨
```

---

## ✅ Done!

```
Header image sekarang tampil di website dengan:
- Gradient overlay
- Title & description
- CTA buttons
- Stats
- Responsive design
```

---

## 🎯 URL Example

**From admin upload tool, you should have URL like:**
```
https://project123.supabase.co/storage/v1/object/public/headers/1721603215234-banner.jpg
                          ↑                                            ↑
                    Your project ID                           Your uploaded file
```

**Paste this exact URL in app/page.jsx imageUrl prop**

---

**Time: 3 minutes total! ⚡**
