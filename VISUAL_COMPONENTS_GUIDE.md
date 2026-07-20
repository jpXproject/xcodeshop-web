# 🎨 Visual Components Guide - Phase 2.6

## UI Layout

```
┌─────────────────────────────────────────────────────┐
│  🐟 PREMIUM HEADER (Dark Theme)                     │
│  ├─ Logo: 🐟 Toko Item & Robux                      │
│  ├─ Search: [🔍 Cari item atau Robux...]           │
│  ├─ Cart Icon: 🛒 [badge: count]                    │
│  └─ Info Badges:                                     │
│     ├─ ✓ AMAN (Mint Green)                          │
│     ├─ 💎 HARGA (Purple)                            │
│     ├─ ⚡ PROSES (Cyan)                             │
│     └─ 🏦 BAYAR (Orange)                            │
├─────────────────────────────────────────────────────┤
│  PROMO BAR (Gradient Blue)                          │
│  🎉 Promo Spesial - Diskon hingga 20%              │
├─────────────────────────────────────────────────────┤
│  HERO SECTION (Dark BG with gradient)               │
│  🐟 Fish It Items & 💎 Robux Terpercaya & Aman     │
│  [Belanja Sekarang] [Lacak Pesanan]                │
│  Stats: 5K+ Pelanggan | 39+ Produk | 4.9⭐ Rating │
├─────────────────────────────────────────────────────┤
│  FEATURE CARDS (3 columns)                          │
│  [🎁 Item Lengkap] [💎 Top Up Robux] [⚡ Instan]  │
├─────────────────────────────────────────────────────┤
│  CATEGORY TABS (Horizontal Scroll)                  │
│  [📦 Semua] [🐟 Fish It] [💎 Robux] [⭐ Populer] │
│                           ↑ Active with glow        │
│  [🔥 Promo] [Sort By ▼] [Search Filter]            │
├─────────────────────────────────────────────────────┤
│  ⭐ FEATURED CAROUSEL (Auto-scroll)                 │
│  ◄ [Product Card] [Product Card] [Product Card] ► │
│        [●] [○] [○]  ← Dot indicators               │
├─────────────────────────────────────────────────────┤
│  PRODUCT GRID (4 columns)                           │
│  [Product] [Product] [Product] [Product]            │
│  [Product] [Product] [Product] [Product]            │
│                                                      │
│  [Load More]                                        │
├─────────────────────────────────────────────────────┤
│  FOOTER                                             │
└─────────────────────────────────────────────────────┘
```

---

## Color Palette

### Primary Colors
```
Cyan (#00D9FF)
▓▓▓▓▓▓▓▓▓▓▓▓▓▓ ← Primary buttons, glows, highlights

Magenta (#FF006E)
▓▓▓▓▓▓▓▓▓▓▓▓▓▓ ← Secondary accent, badges
```

### Background Colors
```
Deep Dark (#0F1419)
▓▓▓▓▓▓▓▓▓▓▓▓▓▓ ← Main background

Surface (#1A1F2E)
▓▓▓▓▓▓▓▓▓▓▓▓▓▓ ← Header, surface elements

Card (#222836)
▓▓▓▓▓▓▓▓▓▓▓▓▓▓ ← Product cards, containers
```

### Accent Colors
```
Success - Mint (#06FFA5)
▓▓▓▓▓▓▓▓▓▓▓▓▓▓ ← Success states, checkmarks

Danger - Red (#FF4757)
▓▓▓▓▓▓▓▓▓▓▓▓▓▓ ← Errors, danger actions

Purple (#B537FF)
▓▓▓▓▓▓▓▓▓▓▓▓▓▓ ← Gradient elements
```

### Text Colors
```
Light Text (#E8EAED)
████████████████ Light text on dark

Muted Text (#9CA3AF)
████████████████ Secondary text, labels
```

---

## Component Interactions

### PremiumHeader
```
STATE 1: DEFAULT
┌───────────────────────────────────────┐
│ 🐟 Toko Item & Robux          🛒 (5) │
│ [🔍 Cari item atau Robux...        ] │
│ ✓ AMAN | 💎 HARGA | ⚡ PROSES | 🏦 BAYAR │
└───────────────────────────────────────┘

STATE 2: SEARCH FOCUSED
┌───────────────────────────────────────┐
│ 🐟 Toko Item & Robux          🛒 (5) │
│ ╔═ Cari item atau Robux...        ╗ ← Cyan glow
│ ║                                  ║
│ ╚══════════════════════════════════╝
│ ✓ AMAN | 💎 HARGA | ⚡ PROSES | 🏦 BAYAR │
└───────────────────────────────────────┘
```

### CategoryTabs
```
STATE 1: DEFAULT
[ 📦 Semua ] [ 🐟 Fish It ] [ 💎 Robux ] [ ⭐ Populer ] [ 🔥 Promo ]
│           │               │             │               │
└─ Subtle   └─ Gray bg      └─ Gray bg    └─ Gray bg      └─ Gray bg
  border

STATE 2: ACTIVE (Fish It tab clicked)
[ 📦 Semua ] [ 🐟 Fish It ] [ 💎 Robux ] [ ⭐ Populer ] [ 🔥 Promo ]
               └─────────────────────────────────────────┘
                 Scale: 1.05, Gradient Fill (Cyan→Magenta)
                 Glow: 0 0 20px rgba(0, 217, 255, 0.4)
```

### FeaturedCarousel
```
SLIDE TRANSITION
┌─────────────────────────────────────┐
│ ⭐ Produk Unggulan                  │
│ Pilihan terbaik dengan rating tertinggi │
│                                     │
│  ◄  [Product 1] [Product 2] [Product 3]  ►
│      ↕ Smooth 500ms transition      ↕
│      ↓                              ↓
│      [Product 2] [Product 3] [Product 4]
│                                     │
│      [●] [○] [○]  ← Update position │
└─────────────────────────────────────┘

AUTO-SCROLL: Every 5 seconds
Pause on: Hover over carousel
Resume on: Mouse leave
```

---

## Responsive Breakpoints

### Mobile (< 640px)
```
┌──────────┐
│ HEADER   │ ← Sticky
├──────────┤
│PROMO BAR │
├──────────┤
│ HERO     │ ← Single column text
├──────────┤
│ FEATURE  │ ← Stacked 1 column
│ CARDS    │
├──────────┤
│CATEGORY  │ ← Horizontal scroll
│ TABS     │ ← 2.5 visible
├──────────┤
│CAROUSEL  │ ← 1 item visible
│(featured)│
├──────────┤
│PRODUCTS  │ ← 2 column grid
│ GRID     │
├──────────┤
│ FOOTER   │
└──────────┘
```

### Tablet (640px - 1024px)
```
┌─────────────────────┐
│ HEADER              │
├─────────────────────┤
│ HERO                │
├─────────────────────┤
│ FEATURE CARDS (3)   │
├─────────────────────┤
│ CATEGORY TABS       │
├─────────────────────┤
│ CAROUSEL (2 items)  │
├─────────────────────┤
│ PRODUCTS (3 cols)   │
├─────────────────────┤
│ FOOTER              │
└─────────────────────┘
```

### Desktop (> 1024px)
```
┌───────────────────────────────────┐
│ HEADER (Full width)               │
├───────────────────────────────────┤
│ HERO (Full width)                 │
├───────────────────────────────────┤
│ FEATURE CARDS (3 equal columns)   │
├───────────────────────────────────┤
│ CATEGORY TABS (Horizontal)        │
├───────────────────────────────────┤
│ CAROUSEL (3 items visible)        │
├───────────────────────────────────┤
│ PRODUCTS (4 column grid)          │
├───────────────────────────────────┤
│ FOOTER                            │
└───────────────────────────────────┘
```

---

## Animation & Effects

### Glow Effects
```
Search Bar Focus:
box-shadow: 0 0 20px rgba(0, 217, 255, 0.3)

Category Tab Active:
box-shadow: 0 0 20px rgba(0, 217, 255, 0.4), 
            0 0 40px rgba(255, 0, 110, 0.2)

Carousel Button:
box-shadow: 0 0 15px rgba(0, 217, 255, 0.3)  ← Prev
box-shadow: 0 0 15px rgba(255, 0, 110, 0.3)  ← Next
```

### Transitions
```
Header: 300ms ease-in-out
Tabs: 300ms ease
Carousel: 500ms ease-out (slide transition)
Hover Effects: 300ms ease
```

### Hover States
```
Feature Card:
  Default:   boxShadow: SHADOWS.sm
  Hover:     boxShadow: SHADOWS.md, transform: translateY(-4px)

Category Tab:
  Default:   scale(1)
  Active:    scale(1.05)

Carousel Button:
  Default:   scale(1)
  Hover:     scale(1.1)

Info Badge:
  Default:   scale(1)
  Hover:     scale(1.05)
```

---

## Dark Theme Design Philosophy

1. **Deep Blacks** - #0F1419 for eye comfort on dark screens
2. **Vibrant Accents** - Cyan & Magenta for high contrast and premium feel
3. **Subtle Depths** - Card backgrounds slightly lighter for hierarchy
4. **Glowing Effects** - Cyan glow for interactive elements (cyberpunk aesthetic)
5. **Generous Spacing** - More padding/margin for breathing room
6. **High Contrast Text** - Light text (#E8EAED) on dark backgrounds for accessibility

---

## Files Reference

| Component | File | Lines | Size |
|-----------|------|-------|------|
| PremiumHeader | `components/ui/PremiumHeader.jsx` | 228 | ~7.2 KB |
| CategoryTabs | `components/ui/CategoryTabs.jsx` | 59 | ~1.8 KB |
| FeaturedCarousel | `components/ui/FeaturedCarousel.jsx` | 107 | ~3.4 KB |
| **Total** | | **394** | **~12.4 KB** |

---

**Last Updated:** July 20, 2026
**Status:** ✅ Ready for Production
