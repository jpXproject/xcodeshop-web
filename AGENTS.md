# AGENTS.md — XCodeShop

Instructions for Cursor Agent / Cloud Agent working in this repo.

## Quick start

```bash
cp .env.example .env.local   # fill Supabase keys
npm install
npm run dev                  # http://localhost:3000
```

Or in Cursor Desktop: **Terminal → Run Task… → `XCodeShop: Dev Server`**

## Stack

- Next.js App Router (`app/`)
- Tailwind CSS + design tokens (`lib/tokens.js`)
- Supabase client (`lib/supabase.js`)
- Cart in localStorage (`lib/cart-service.js`)

## Critical flows

1. **Homepage** — browse / add to cart / Beli → `/order?id=`
2. **Checkout** — cart or `?id=` → form → payment (simulated) → `/track?code=INVOICE`
3. **Track** — invoice lookup via Supabase RPC `get_order_by_id`

## Design direction

Dark Roblox gaming, compact, powerful, light motion. Brand **XCodeShop** must be hero-level. Accent: Roblox red + gold for prices only.

## Do not

- Collect Roblox passwords / 2FA codes
- Commit `.env.local`
- Reintroduce multi-color glow UI (cyan/magenta/purple)
