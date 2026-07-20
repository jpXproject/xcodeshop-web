# 🎬 Step-by-Step Visual Guide - Upload Assets & See Real-Time

## ⏱️ Time to Complete: 5-10 minutes

---

## 🎯 STEP 1: Open Windows File Explorer

```
1. Press: Windows Key + E
   (atau click folder icon di taskbar)

2. Navigate to folder structure:
   C:\ → Users → XCODE → (navigate or paste path)
   
3. Paste this path in address bar:
   d:\WEBSITES\xcodeshop-web\public\
   
   Result:
   ┌─────────────────────────────┐
   │ 📁 public                   │
   ├─────────────────────────────┤
   │ 📁 products    (37 images)  │
   │ 📁 header      (empty)      │
   └─────────────────────────────┘
```

---

## 🎯 STEP 2: Verify Product Images Exist

```
Double-click: 📁 products

Result:
┌─────────────────────────────────────┐
│ 📁 products                         │
├─────────────────────────────────────┤
│ 📄 100-robux.png                   │
│ 📄 1000-robux.png                  │
│ 📄 50-robux.png                    │
│ 📄 puffy-fishy.png        ✨       │
│ 📄 cosmic-penguin.png     ✨       │
│ 📄 arctic-egg-x1.png               │
│ ... (31 more images)               │
└─────────────────────────────────────┘

✅ Total: 37 images ready to use!
```

---

## 🎯 STEP 3: Create Header Folder (If Not Exist)

```
Back in: d:\WEBSITES\xcodeshop-web\public\

Right-click → New → Folder
Name: header
Press Enter

Result:
┌─────────────────────────────┐
│ 📁 public                   │
├─────────────────────────────┤
│ 📁 products    (37 images)  │
│ 📁 header      (NEW!)       │
└─────────────────────────────┘
```

---

## 🎯 STEP 4: Add Banner Images to /header/ (Optional but Recommended)

### Option A: Use Sample Image

**If you don't have images yet, I can create placeholder banners:**

```
I can create:
1. hero-banner.jpg (1920x600) - For hero section
2. carousel-banner.png (800x400) - For carousel header
3. promo-banner.jpg (1200x400) - For promo section

Want me to generate these? Reply: YES
```

### Option B: Use Your Own Images

```
1. Open: C:\Users\XCODE\Downloads\
   (or wherever your images are)

2. Copy files:
   - hero-banner.jpg
   - carousel-banner.png
   - promo-banner.jpg
   - etc...

3. Paste into: d:\WEBSITES\xcodeshop-web\public\header\

Result:
┌──────────────────────────────────────┐
│ 📁 header                            │
├──────────────────────────────────────┤
│ 📄 hero-banner.jpg                  │
│ 📄 carousel-banner.png              │
│ 📄 promo-banner.jpg                 │
└──────────────────────────────────────┘
```

---

## 🎯 STEP 5: Update Product Database (If image_url is NULL)

**Current Status:** Product images filename match `/public/products/` filenames ✅

**If product images show as broken link, run this:**

```sql
-- Supabase SQL Editor
-- Go to: https://app.supabase.com → SQL Editor → New Query

UPDATE products
SET image_url = CONCAT(
  '/products/',
  LOWER(REPLACE(name, ' ', '-')),
  '.png'
)
WHERE image_url IS NULL OR image_url = '';

-- Example results:
-- name: "Puffy Fishy" → image_url: "/products/puffy-fishy.png"
-- name: "100 Robux" → image_url: "/products/100-robux.png"
```

---

## 🎯 STEP 6: Verify Dev Server is Running

```
Open Terminal (PowerShell):
Press: Ctrl + `  (backtick in VS Code)

or Open new PowerShell window

Check if running:
> cd d:\WEBSITES\xcodeshop-web
> npm run dev

Expected output:
▲ Next.js 16.2.10
- Local:         http://localhost:3000  ✅
- Network:       http://192.168.1.201:3000
- Environments: .env.local
✓ Ready in XXXms
```

---

## 🎯 STEP 7: Open Browser & Check Carousel

```
1. Open Browser:
   http://localhost:3000

2. Scroll down to find sections:
   ┌─────────────────────────────────────┐
   │ ⭐ Produk Unggulan (Featured Carousel)
   │                                     │
   │ ◄  [Image] [Image] [Image]  ►       │
   │      ↑       ↑       ↑              │
   │   Product Image from:               │
   │   /public/products/...png           │
   │                                     │
   │  [●] [○] [○] ← Auto-rotate ✨      │
   └─────────────────────────────────────┘

   Also check:
   - Product Grid (below)
   - All cards show images ✅

3. If images show broken:
   - Press F12 (DevTools)
   - Check Network tab
   - Look for 404 errors
   - Check file paths
```

---

## 🎯 STEP 8: Test Carousel Real-Time

```
Browser (http://localhost:3000):

✅ Check 1: Auto-scroll
   - Images change every 5 seconds automatically
   - No refresh needed

✅ Check 2: Manual Navigation
   - Click ◄ button → Previous slide
   - Click ► button → Next slide
   - Slides transition smoothly (500ms)

✅ Check 3: Dot Indicators
   - [●] shows current slide
   - Click dot → jump to slide
   - Dots update as carousel scrolls

✅ Check 4: Hover Pause
   - Hover over carousel → auto-scroll pauses
   - Move mouse away → auto-scroll resumes
```

---

## 🎯 STEP 9: Rapid Design Iteration

```
After verifying images show correctly:

1. Edit code (e.g., ProductCard.jsx):
   - Change styling
   - Update glow effects
   - Adjust spacing
   - Modify colors

2. Save file (Ctrl + S):
   - Dev server auto-recompiles
   - Browser auto-refreshes

3. See changes immediately!
   ✨ No build step needed
   ✨ Real-time visual feedback

Example iteration:
┌─────────────────┐
│ Edit ProductCard│
│ Ctrl + S        │ → Compiled in 1.5s
│ Refresh browser │ → See changes instantly!
│ Adjust UI       │
│ Repeat          │
└─────────────────┘
```

---

## 🖼️ Expected Visual Results

### After Step 7: Browser Shows

```
┌───────────────────────────────────────────┐
│  STICKY HEADER (Dark Theme)              │
│  🐟 Logo | 🔍 Search | 🛒 Cart | Menu   │
├───────────────────────────────────────────┤
│  PROMO BAR: 🎉 Diskon 20%                │
├───────────────────────────────────────────┤
│  HERO SECTION                             │
│  🐟 Fish It & 💎 Robux Terpercaya       │
├───────────────────────────────────────────┤
│  FEATURE CARDS (3 columns)               │
│  [🎁] [💎] [⚡]                          │
├───────────────────────────────────────────┤
│  CATEGORY TABS (Horizontal Scroll)       │
│  [📦] [🐟] [💎] [⭐] [🔥]               │
├───────────────────────────────────────────┤
│  ⭐ FEATURED CAROUSEL (WITH IMAGES!) ✨  │
│  ◄ [Product Image] [Image] [Image] ►    │
│      [●] [○] [○]                        │
│      Auto-scroll running...              │
├───────────────────────────────────────────┤
│  PRODUCT GRID (4 columns)                │
│  [Image] [Image] [Image] [Image]        │
│  [Card]  [Card]  [Card]  [Card]        │
│  ...                                     │
├───────────────────────────────────────────┤
│  FOOTER                                  │
└───────────────────────────────────────────┘

✅ All images loading
✅ Carousel auto-rotating
✅ Colors vibrant (dark theme)
✅ Responsive layout
✅ Ready for iteration!
```

---

## 🎨 Dark Theme Colors Visible

```
After opening http://localhost:3000:

HEADER:
  Background: Deep Dark (#0F1419) ✅
  Text: Light (#E8EAED) ✅
  Search Glow: Cyan (#00D9FF) on focus ✅
  
CAROUSEL BUTTONS:
  Prev ◄: Cyan glow ✅
  Next ►: Magenta glow ✅
  
CATEGORY TABS:
  Active: Cyan→Magenta gradient glow ✅
  
PRODUCT CARDS:
  Background: Dark card (#222836) ✅
  Price: Gradient pink/blue ✅
  Hover: Scale + shadow effect ✅
  
FEATURE CARDS:
  Background: Dark with gradient ✅
  Icons: Colored backgrounds ✅
```

---

## ✅ Checklist - Mark as Done

- [ ] Opened File Explorer
- [ ] Verified `/public/products/` has 37 images
- [ ] Created `/public/header/` folder
- [ ] Added banner images to header folder (optional)
- [ ] Updated product database image_url (if needed)
- [ ] Dev server running at http://localhost:3000
- [ ] Opened browser and scrolled to carousel
- [ ] Saw product images loading in carousel ✨
- [ ] Tested carousel auto-scroll (works!)
- [ ] Tested manual navigation (◄ ► buttons work!)
- [ ] Tested dot indicators (can click to jump!)
- [ ] Ready to iterate design with real images!

---

## 🚨 If Images Don't Show

### Problem 1: 404 Error

```
DevTools (F12) → Network tab shows 404

Solution:
1. Check filename matches exactly
   Example: /products/puffy-fishy.png
            NOT /products/Puffy-Fishy.png (case!)
            NOT /products/puffy_fishy.png (underscore!)

2. Verify file exists:
   PowerShell: Test-Path "d:\...\public\products\puffy-fishy.png"
   Result: True ✅ or False ❌

3. Check image_url in database:
   Supabase → products table → image_url column
   Should be: /products/puffy-fishy.png
```

### Problem 2: Broken Image Icon

```
Image shows but can't load

Solution:
1. Check image file not corrupted:
   Right-click → Open with → Paint
   If opens, file OK ✅

2. Try hard refresh:
   Ctrl + Shift + R

3. Check file size:
   Should be < 500KB per image
   If > 5MB, might be too large
```

### Problem 3: Carousel Empty

```
Carousel container shows but no images

Solution:
1. Check featured products in database:
   Supabase → products table → featured column
   Should have some true values

2. Check carousel code:
   products.filter((p) => p.featured)
   Should return > 0 products

3. Check browser console (F12):
   Look for errors
   Check if products loaded
```

---

## 🎓 Next After Images Work

Once carousel shows images correctly:

1. **Test Responsive:**
   - Resize browser window
   - Check mobile view (F12 → responsive)
   - Verify 1 item on mobile, 3 on desktop

2. **Iterate Design:**
   - Adjust glow effects
   - Change colors
   - Add animations
   - Update spacing

3. **Add More Features:**
   - Product quick view
   - Wishlist
   - Reviews
   - Recommendations

4. **Performance:**
   - Check Network tab
   - Optimize image sizes
   - Measure load time

---

## 💡 Pro Tips

```
1. Keep DevTools open (F12)
   - Network tab: see image load times
   - Console: catch errors early
   - Elements: inspect CSS changes

2. Use Ctrl + Shift + R for hard refresh
   - Clears browser cache
   - Forces reload from server

3. Save code with Ctrl + S
   - Hot reload compiles automatically
   - Refresh browser to see changes

4. Test on different browsers
   - Chrome (default)
   - Firefox
   - Edge
   - Mobile Safari

5. Monitor build time
   - Should be < 5 seconds
   - If slower, check file size
```

---

**Status:** Ready to upload and see real-time changes! 🚀

**Next:** Reply with your images or I can generate sample banners for testing!
