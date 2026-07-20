# Phase 2.5 Setup Guide - Populate Database dengan Real Products

## 📋 Langkah-Langkah Setup

### **STEP 1: Run Migration SQL di Supabase**

1. Buka **Supabase Dashboard** → Pilih project kamu
2. Masuk ke **SQL Editor** → Buat **New Query**
3. Copy-paste semua kode dari file:
   ```
   supabase/migration-phase2-5-images.sql
   ```
4. Klik **Run** dan tunggu selesai
5. Verifikasi: Lihat di **Table Editor** → `products` table harus punya kolom baru:
   - `image_url`
   - `image_alt`
   - `rarity`
   - `rating`
   - `review_count`
   - `inventory_quantity`

✅ **Check**: Table `categories` harus ada kolom "Robux"

---

### **STEP 2: Generate Placeholder Images (Optional)**

Jika mau placeholder images, jalankan:
```bash
npm run generate-images
# atau manual:
node scripts/generate-product-images.js
```

Ini akan membuat 39 image files di `public/products/`:
- `puffy-fishy.png`
- `boost-converter-1-3.png`
- dll...
- `robux-50.png`, `robux-100.png`, etc.

❗ **NOTE**: Images sekarang adalah placeholder/generated. Nanti bisa replace dengan real screenshots dari Tankenuf.

---

### **STEP 3: Seed Database dengan 39 Produk Real**

Jalankan seeding script:
```bash
node scripts/seed-phase2-5.js
```

**Output yang diharapkan**:
```
🌱 Starting Phase 2.5 database seed...

📍 Fetching category IDs...
✅ Found categories: Fish It (1), Robux (2)

🗑️  Clearing existing products...

📦 Inserting 34 Fish It products...
✅ Inserted 34 Fish It products

💎 Inserting 5 Robux products...
✅ Inserted 5 Robux products

✅ Phase 2.5 seed completed successfully!
📊 Total products: 39
🎉 Ready for Phase 2.5 deployment!
```

---

### **STEP 4: Verify Data di Supabase**

1. Buka **Table Editor** → `products`
2. Filter by `tag = 'Fish It'` → Should see 34 items ✅
3. Filter by `tag = 'Robux'` → Should see 5 items ✅
4. Check kolom:
   - `name` - Product name
   - `price` - Harga
   - `rarity` - common/uncommon/rare/epic/legendary
   - `sold` - Total terjual
   - `inventory_quantity` - Stock
   - `image_url` - Path ke gambar

---

### **STEP 5: Test Frontend**

```bash
npm run dev
# Buka http://localhost:3000
```

**Yang harus kelihatan**:
- ✅ Homepage dengan hero premium
- ✅ 39 product cards di grid
- ✅ Gambar di setiap card (atau icon jika gambar gagal load)
- ✅ Rarity badges (⭐, 💎, 👑, etc)
- ✅ Stock status badges (Tersedia, Terbatas, Habis)
- ✅ Filtering by category (Fish It / Robux)
- ✅ Search products
- ✅ Sorting (Terbaru, Paling Laku, Harga)
- ✅ Add to cart & cart persistence
- ✅ Stars rating

---

### **STEP 6: Troubleshooting**

#### Problem: "Gagal memload produk"
**Solution**:
1. Check Supabase connection: Buka browser console (F12)
2. Verify `.env.local` punya:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
3. Refresh halaman

#### Problem: Products tidak muncul
**Solution**:
1. Check di Supabase: `products` table kosong?
2. Run seed script lagi:
   ```bash
   node scripts/seed-phase2-5.js
   ```
3. Clear browser cache (Ctrl+Shift+Delete)

#### Problem: Gambar tidak muncul
**Solution**:
1. Placeholder images belum di-generate?
   ```bash
   node scripts/generate-product-images.js
   ```
2. Check `/public/products/` folder ada files?
3. Check image URL di database (harus `/products/filename.png`)

#### Problem: Warna tema salah / tidak pastel
**Solution**:
1. Clear browser cache completely
2. Hard refresh: `Ctrl+Shift+R` (Windows) atau `Cmd+Shift+R` (Mac)
3. Check `lib/tokens.js` sudah update ke pastel colors

---

### **STEP 7: Next Steps**

Setelah data berhasil di-populate:

1. **Task 7**: Add Advanced Features (lazy load, image optimization)
2. **Task 8**: Final polish & deploy
3. **Optional**: Ganti placeholder images dengan real Tankenuf screenshots
4. **Optional**: Fine-tune harga atau inventory sesuai kebutuhan

---

## 📊 Product Data Summary

### **Fish It Items (34 total)**
- Puffy Fishy (1 variant)
- Boost Converter (2 variants)
- Sunshine Cello
- Red Panda
- Unicorn
- Kawaii Egg (2 variants)
- Galaxy Compressor
- Spins (1x, 10x, 25x)
- Luck items (VIP, Advanced, Extra, Small)
- Mutations
- Double XP
- Sell Anywhere
- Dragon Bundle
- Arctic Egg (4 variants)
- MEGA Yacht
- Blossom Compressor
- Cosmic Penguin (3 variants)
- Aero Egg (2 variants)

### **Robux (5 denominations)**
- 50 Robux
- 100 Robux
- 200 Robux
- 500 Robux
- 1000 Robux

---

## 🎯 Checklist

- [ ] Run migration SQL di Supabase
- [ ] Verify kolom baru di products table
- [ ] (Optional) Generate placeholder images
- [ ] Run seed script `node scripts/seed-phase2-5.js`
- [ ] Verify 39 products di Supabase
- [ ] Test frontend `npm run dev`
- [ ] Check filtering/sorting works
- [ ] Check cart works
- [ ] Confirm pastel theme applied
- [ ] Ready for Task 7!

---

## 📞 Support

Jika ada issue, check:
1. Browser console (F12) untuk error messages
2. Supabase logs: Dashboard → Logs
3. Network tab (F12 → Network) untuk API calls
4. Re-run migration & seed jika ada kesalahan

**Good luck!** 🚀
