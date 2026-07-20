"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Waves, Zap, Users, ChevronRight, Megaphone, X, ShoppingCart, Trash2, Search } from "lucide-react";
import { COLORS, FONT_HEADING, rupiah } from "@/lib/tokens";
import GlobalStyles from "@/components/ui/GlobalStyles";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import FeatureCard from "@/components/ui/FeatureCard";
import SearchBar from "@/components/ui/SearchBar";
import CategoryChip from "@/components/ui/CategoryChip";
import ProductCard from "@/components/ui/ProductCard";
import { SkeletonProductCard } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import Drawer from "@/components/ui/Drawer";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Button from "@/components/ui/Button";
import { ToastProvider, useToast } from "@/components/ui/Toast";

// ---------------------------------------------------------------------------
// XCodeShop — Homepage (refactored onto the shared design system)
// ---------------------------------------------------------------------------

const CATEGORIES = [
  { id: "semua", label: "Semua" },
  { id: "fishit", label: "Fish It" },
  { id: "topup", label: "Top Up" },
  { id: "populer", label: "Populer" },
  { id: "promo", label: "Promo" },
];

const PRODUCTS = [
  { id: 1, name: "Ability Spin x1", tag: "Fish It", cat: ["fishit"], price: 5000, sold: 812, stock: "ready", featured: false, glyph: "spin" },
  { id: 2, name: "Ability Spin x10", tag: "Fish It", cat: ["fishit", "populer"], price: 42000, sold: 654, stock: "ready", featured: true, glyph: "spin" },
  { id: 3, name: "Ability Spin x25", tag: "Fish It", cat: ["fishit"], price: 98000, sold: 301, stock: "ready", featured: false, glyph: "spin" },
  { id: 4, name: "Boost Peruntungan x8 — 6 Jam", tag: "Fish It", cat: ["fishit", "promo"], price: 39000, sold: 120, stock: "ready", featured: false, glyph: "luck" },
  { id: 5, name: "Boost Peruntungan x8 — 24 Jam", tag: "Fish It", cat: ["fishit", "populer"], price: 89000, sold: 245, stock: "ready", featured: true, glyph: "luck" },
  { id: 6, name: "Boost Peruntungan x8 — 7 Hari", tag: "Fish It", cat: ["fishit"], price: 289000, sold: 58, stock: "limited", featured: false, glyph: "luck" },
  { id: 7, name: "Mutation Charm", tag: "Fish It", cat: ["fishit", "promo"], price: 26500, sold: 190, stock: "ready", featured: false, glyph: "charm" },
  { id: 8, name: "Peti Telur Langka", tag: "Fish It", cat: ["fishit"], price: 46000, sold: 88, stock: "ready", featured: false, glyph: "egg" },
  { id: 9, name: "Top Up Robux 100", tag: "Top Up", cat: ["topup"], price: 15500, sold: 430, stock: "ready", featured: false, glyph: "robux" },
  { id: 10, name: "Top Up Robux 400", tag: "Top Up", cat: ["topup", "populer"], price: 58000, sold: 512, stock: "ready", featured: true, glyph: "robux" },
  { id: 11, name: "Pass Server Mewah — 1 Hari", tag: "Fish It", cat: ["fishit"], price: 10500, sold: 64, stock: "ready", featured: false, glyph: "pass" },
  { id: 12, name: "Pancing Legendaris", tag: "Fish It", cat: ["fishit"], price: 33500, sold: 0, stock: "habis", featured: false, glyph: "rod" },
];

function HomepageContent() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("semua");
  const [visibleCount, setVisibleCount] = useState(8);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [promoVisible, setPromoVisible] = useState(true);
  const [removeTarget, setRemoveTarget] = useState(null);
  const { showToast } = useToast();

  // Simulated initial fetch — swap for a real Supabase query in production.
  useEffect(() => {
    const t = setTimeout(() => setLoadingProducts(false), 500);
    return () => clearTimeout(t);
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} ditambahkan ke keranjang`, "success");
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
    setRemoveTarget(null);
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = activeCat === "semua" || p.cat.includes(activeCat);
      const matchQuery = p.name.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [query, activeCat]);

  const visibleProducts = filtered.slice(0, visibleCount);

  return (
    <div className="w-full min-h-screen" style={{ background: COLORS.bg, color: COLORS.text, fontFamily: "'Inter', sans-serif" }}>
      <GlobalStyles />

      <Header activePage="home" cartCount={cartCount} onCartClick={() => setCartOpen(true)} />

      {promoVisible && (
        <div
          className="flex items-center justify-center gap-2 text-xs font-medium px-4 py-2 relative"
          style={{ background: "rgba(244,180,0,0.1)", borderBottom: `1px solid ${COLORS.border}`, color: COLORS.primary }}
        >
          <Megaphone size={13} />
          <span>Promo minggu ini — diskon boost peruntungan hingga 20%</span>
          <button onClick={() => setPromoVisible(false)} className="absolute right-4 top-1/2 -translate-y-1/2" aria-label="Tutup promo">
            <X size={13} style={{ color: COLORS.textMuted }} />
          </button>
        </div>
      )}

      {/* Hero */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-14 text-center overflow-hidden">
        <div className="relative w-fit mx-auto mb-6">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute inset-0 rounded-full"
              style={{ border: `1px solid ${COLORS.primary}`, animation: `ping-ring 2.8s ease-out infinite`, animationDelay: `${i * 0.9}s` }}
            />
          ))}
          <div
            className="relative w-16 h-16 rounded-full flex items-center justify-center"
            style={{ background: "rgba(244,180,0,0.08)", border: `1px solid rgba(244,180,0,0.3)` }}
          >
            <Waves size={26} style={{ color: COLORS.primary }} />
          </div>
        </div>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight max-w-2xl mx-auto" style={{ fontFamily: FONT_HEADING }}>
          Item <span style={{ color: COLORS.primary }}>Fish It</span> sampai ke tanganmu dalam hitungan menit
        </h1>
        <p className="mt-4 text-sm sm:text-base max-w-lg mx-auto" style={{ color: COLORS.textMuted }}>
          Pilih item, isi data, bayar — beres. Toko digital resmi untuk pemain Roblox Fish It di Indonesia.
        </p>

        <div className="mt-7 flex items-center justify-center gap-3">
          <Button variant="primary">Lihat Produk</Button>
          <Button variant="secondary" rightIcon={ChevronRight}>Lacak Pesanan</Button>
        </div>
      </section>

      {/* Feature cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <FeatureCard icon={Zap} title="Top Up Robux" desc="Isi ulang Robux instan dengan proses otomatis dan harga transparan." />
        <FeatureCard icon={Waves} title="Toko Item" desc="Beli item, boost, dan pass Fish It langsung tanpa antre lama." />
        <FeatureCard icon={Users} title="Komunitas" desc="Gabung grup WhatsApp untuk info promo, restock, dan bantuan cepat." />
      </section>

      {/* Search + filter */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-6">
        <SearchBar value={query} onChange={setQuery} placeholder="Cari nama produk..." className="mb-4" />
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <CategoryChip key={c.id} label={c.label} active={activeCat === c.id} onClick={() => setActiveCat(c.id)} />
          ))}
        </div>
      </section>

      {/* Product grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
        {loadingProducts ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonProductCard key={i} />)}
          </div>
        ) : visibleProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {visibleProducts.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
            ))}
          </div>
        ) : (
          <EmptyState icon={Search} title="Produk tidak ditemukan" description="Coba kata kunci lain atau ubah filter kategori." />
        )}

        {!loadingProducts && visibleCount < filtered.length && (
          <div className="flex justify-center mt-8">
            <Button variant="secondary" onClick={() => setVisibleCount((v) => v + 8)}>Muat Lebih Banyak</Button>
          </div>
        )}
      </section>

      <Footer variant="full" />

      {/* Cart drawer */}
      <Drawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        title="Keranjang"
        icon={ShoppingCart}
        footer={
          <>
            <div className="flex items-center justify-between mb-3 text-sm">
              <span style={{ color: COLORS.textMuted }}>Total</span>
              <span className="font-semibold" style={{ color: COLORS.primary }}>{rupiah(cartTotal)}</span>
            </div>
            <Button variant="primary" fullWidth disabled={cart.length === 0}>Checkout</Button>
          </>
        }
      >
        {cart.length === 0 ? (
          <div className="text-center py-16" style={{ color: COLORS.textMuted }}>
            <ShoppingCart size={28} className="mx-auto mb-3 opacity-50" />
            <p className="text-sm">Keranjang masih kosong</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-3 rounded-lg p-3" style={{ background: COLORS.card, border: `1px solid ${COLORS.border}` }}>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate" style={{ color: COLORS.text }}>{item.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: COLORS.primary }}>{rupiah(item.price)} × {item.qty}</p>
                </div>
                <button onClick={() => setRemoveTarget(item)} aria-label="Hapus item">
                  <Trash2 size={15} style={{ color: COLORS.danger }} />
                </button>
              </div>
            ))}
          </div>
        )}
      </Drawer>

      <ConfirmDialog
        open={!!removeTarget}
        onClose={() => setRemoveTarget(null)}
        onConfirm={() => removeTarget && removeFromCart(removeTarget.id)}
        title="Hapus dari keranjang?"
        description={removeTarget ? `"${removeTarget.name}" akan dihapus dari keranjang.` : ""}
        confirmLabel="Hapus"
        danger
      />
    </div>
  );
}

// ToastProvider wraps the page so useToast() works inside HomepageContent.
// In the real Next.js app, move ToastProvider up to app/layout.jsx instead.
export default function Homepage() {
  return (
    <ToastProvider>
      <HomepageContent />
    </ToastProvider>
  );
}
