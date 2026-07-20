# Quick Manual Test Guide - Phase 2 Features

## Start Dev Server
```bash
npm run dev
# Open http://localhost:3000
```

## Test Checklist (Quick Version)

### ✅ Product Badges
1. Look at product cards
2. Verify badges appear (🔥 Best Seller, ⭐ Popular, 💎 Unggulan)
3. Verify stock status badge in top-right (Tersedia/Terbatas/Habis)

### ✅ Sorting & Filtering
1. Use search bar - type "Fish" → should filter instantly
2. Click category chips:
   - "Semua" → shows all
   - "Fish It" → only Fish It
   - "Top Up" → only Top Up
3. Try sort dropdown:
   - "Terbaru" 
   - "Paling Laku"
   - "Harga: Rendah ke Tinggi"
   - "Harga: Tinggi ke Rendah"

### ✅ Persistent Cart
1. Click "Keranjang" on any product
2. Close browser completely
3. Reopen site - item should still be in cart
4. Open DevTools → Console → `localStorage.getItem('xcodeshop_cart')` should show data

### ✅ Quantity Controls
1. Add item to cart
2. Open cart drawer (click cart icon in header)
3. See -/qty/+ buttons
4. Click + to increase qty
5. Click - to decrease qty
6. Try clicking - when qty=1 (should remove item)

### ✅ Related Products
1. Scroll to bottom of homepage
2. Should see "Produk yang Mungkin Anda Sukai" section
3. Should show up to 4 products
4. Click "Keranjang" on related product - should add to cart

### ✅ Inventory Display
1. Look for products with inventory bars (green/orange/red)
2. Look for "Stok: XX" text
3. Look for "⚠️ Stok terbatas" or red "Reorder" alerts
4. (Note: inventory_quantity field needs to be populated first)

### ✅ Mobile Responsive
1. Open DevTools → Toggle device toolbar
2. Try phone (375px) - should be 2 columns
3. Try tablet (768px) - should be 3 columns
4. Try desktop (1024px) - should be 4 columns

### ✅ Empty States
1. Search for something that doesn't exist
2. Should see "Produk tidak ditemukan"
3. Clear cart completely
4. Should see "Keranjang masih kosong"

---

## Build Status
- Last Build: ✅ SUCCESSFUL
- Compiled: 9.2s
- Pages Generated: 12/12
- Exit Code: 0

---

## Browser Console
Run these commands in DevTools Console to verify:

```javascript
// Check cart data
console.log(JSON.parse(localStorage.getItem('xcodeshop_cart')));

// Check product count
console.log(document.querySelectorAll('[class*="grid"]').length);

// Check if sort dropdown exists
console.log(document.getElementById('sort-select'));

// Check search input
console.log(document.querySelector('input[placeholder*="Cari"]'));
```

---

## Next Steps
If all tests pass → proceed to Task 8: Final Build & Verification
