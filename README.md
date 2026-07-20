# XCodeShop Web

Toko digital untuk item dan top up Roblox **Fish It**, dibangun dengan Next.js + Tailwind CSS.

## Status saat ini

- ✅ Homepage (`/`)
- ✅ Halaman Pesan (`/order`)
- ✅ Lacak Pesanan (`/track`)
- ✅ Design system reusable (`components/ui/*`)
- ❌ Integrasi Supabase (masih pakai data dummy)
- ❌ Integrasi Midtrans (UI pembayaran masih simulasi)
- ❌ Admin Panel
- ❌ Deployment

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Struktur folder

```
app/
  page.jsx          -> Homepage
  order/page.jsx     -> Halaman Pesan
  track/page.jsx     -> Lacak Pesanan
  layout.jsx         -> Root layout + metadata
  globals.css        -> Tailwind base styles
components/ui/       -> Design system (Button, Input, Card, dst.)
lib/tokens.js         -> Warna, font, helper (rupiah, formatTime)
```

## Catatan keamanan

Halaman pesan (`/order`) sengaja **tidak** menyertakan form untuk mengumpulkan
password akun Roblox atau kode backup 2FA. Metode "top up via username" yang
sudah ada cukup untuk kebutuhan bisnis tanpa risiko keamanan akun pelanggan.
