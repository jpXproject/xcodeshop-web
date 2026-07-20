"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Waves, Zap, Users, ChevronRight, Megaphone, X, ShoppingCart, Trash2, Search, Plus, Minus } from "lucide-react";
import { COLORS, FONT_HEADING, rupiah, SHADOWS, GRADIENTS } from "@/lib/tokens";
import { supabase } from "@/lib/supabase";
import { sortProducts, filterProducts, getRelatedProducts } from "@/lib/product-utils";
import { loadCart, saveCart, removeFromCart as removeFromCartService, updateQty } from "@/lib/cart-service";
import GlobalStyles from "@/components/ui/GlobalStyles";
import Header from "@/components/ui/Header";
import PremiumHeader from "@/components/ui/PremiumHeader";
import HeroSection from "@/components/ui/HeroSection";
import Footer from "@/components/ui/Footer";
import FeatureCard from "@/components/ui/FeatureCard";
import ProductFilters from "@/components/ProductFilters";
import RelatedProducts from "@/components/RelatedProducts";
import ProductCard from "@/components/ui/ProductCard";
import { SkeletonProductCard } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import Drawer from "@/components/ui/Drawer";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Button from "@/components/ui/Button";
import CategoryTabs from "@/components/ui/CategoryTabs";
import FeaturedCarousel from "@/components/ui/FeaturedCarousel";
import { ToastProvider, useToast } from "@/components/ui/Toast";

// ---------------------------------------------------------------------------
// XCodeShop — Homepage (with Supabase integration)
// ---------------------------------------------------------------------------

// Default categories structure (used for UI, actual filter is based on DB)
const DEFAULT_CATEGORIES = [
  { id: "semua", label: "Semua" },
  { id: "fishit", label: "🐟 Fish It" },
  { id: "robux", label: "💎 Robux" },
  { id: "populer", label: "⭐ Populer" },
  { id: "promo", label: "🎉 Promo" },
];

function HomepageContent() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("semua");
  const [sortBy, setSortBy] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(8);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [promoVisible, setPromoVisible] = useState(true);
  const [removeTarget, setRemoveTarget] = useState(null);
  const { showToast } = useToast();

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = loadCart();
    setCart(savedCart);
  }, []);

  // Fetch products from Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoadingProducts(true);
        const { data, error } = await supabase
          .from("products")
          .select("id, name, tag, price, sold, stock, featured, glyph, image_url, image_alt, rarity, rating, review_count")
          .order("featured", { ascending: false })
          .order("sold", { ascending: false });

        if (error) {
          console.error("Failed to fetch products:", error);
          showToast("Gagal memuat produk. Silakan refresh halaman.", "error");
          return;
        }

        // Transform data: add 'cat' field for filtering based on tag
        const transformedProducts = data.map((p) => ({
          ...p,
          cat: [p.tag === "Fish It" ? "fishit" : p.tag === "Robux" ? "robux" : "topup", p.featured ? "populer" : null, Math.random() > 0.7 ? "promo" : null].filter(Boolean),
        }));

        setProducts(transformedProducts);
      } catch (err) {
        console.error("Error fetching products:", err);
        showToast("Terjadi kesalahan saat memuat produk.", "error");
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
  }, [showToast]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      let updated;
      if (existing) {
        updated = prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      } else {
        updated = [...prev, { ...product, qty: 1 }];
      }
      saveCart(updated);
      return updated;
    });
    showToast(`${product.name} ditambahkan ke keranjang`, "success");
  };

  const updateCartQty = (id, newQty) => {
    setCart((prev) => {
      let updated;
      if (newQty <= 0) {
        updated = prev.filter((i) => i.id !== id);
      } else {
        updated = prev.map((i) =>
          i.id === id ? { ...i, qty: Math.max(1, newQty) } : i
        );
      }
      saveCart(updated);
      return updated;
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const updated = removeFromCartService(prev, id);
      return updated;
    });
    setRemoveTarget(null);
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  const filtered = useMemo(() => {
    // First filter by category and search
    const filtered = filterProducts(products, activeCat, query);
    // Then sort by selected criteria
    const sorted = sortProducts(filtered, sortBy);
    return sorted;
  }, [query, activeCat, sortBy, products]);

  const visibleProducts = filtered.slice(0, visibleCount);

  return (
    <div className="w-full min-h-screen" style={{ background: COLORS.bg, color: COLORS.text, fontFamily: "'Inter', sans-serif" }}>
      <GlobalStyles />

      {/* New Premium Header */}
      <PremiumHeader cartCount={cartCount} onSearch={setQuery} />

      {/* Hero Section with Header Image */}
      <HeroSection
        imageUrl="https://apcsifmssvufitqmkeni.supabase.co/storage/v1/object/public/headers/header.png"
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

      {promoVisible && (
        <div
          className="flex items-center justify-center gap-2 text-xs font-medium px-4 py-3 relative"
          style={{
            background: GRADIENTS.blue,
            borderBottom: `1px solid ${COLORS.border}`,
            color: "#FFFFFF",
            boxShadow: SHADOWS.sm,
          }}
        >
          <Megaphone size={14} />
          <span>🎉 Promo Spesial - Diskon hingga 20% untuk pembelian pertama!</span>
          <button
            onClick={() => setPromoVisible(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70"
            aria-label="Tutup promo"
          >
            <X size={14} />
          </button>
        </div>
      )}



      {/* Feature cards - Neumorphic */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          {
            icon: "🎁",
            title: "Item Lengkap",
            desc: "Semua item Fish It tersedia dari Puffy hingga Legend Pet",
            color: GRADIENTS.pink,
          },
          {
            icon: "💎",
            title: "Top Up Robux",
            desc: "Nominal fleksibel dari 50 hingga 1000 Robux",
            color: GRADIENTS.purple,
          },
          {
            icon: "⚡",
            title: "Instan & Aman",
            desc: "Proses otomatis, verified seller, jaminan 100%",
            color: GRADIENTS.green,
          },
        ].map((feature, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1"
            style={{
              background: COLORS.card,
              boxShadow: SHADOWS.sm,
              border: `1px solid ${COLORS.border}`,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = SHADOWS.md)}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = SHADOWS.sm)}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-2xl"
              style={{
                background: feature.color,
                boxShadow: SHADOWS.sm,
              }}
            >
              {feature.icon}
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: COLORS.text }}>
              {feature.title}
            </h3>
            <p style={{ color: COLORS.textMuted }}>{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* Search + filter - with title */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <h2
          className="text-2xl sm:text-3xl font-bold mb-6"
          style={{ color: COLORS.text, fontFamily: FONT_HEADING }}
        >
          🛍️ Belanja Produk
        </h2>

        {/* Category Tabs */}
        <CategoryTabs
          activeCategory={activeCat}
          onCategoryChange={setActiveCat}
          categories={[
            { id: "semua", label: "Semua", emoji: "📦" },
            { id: "fishit", label: "Fish It", emoji: "🐟" },
            { id: "robux", label: "Top Up Robux", emoji: "💎" },
            { id: "populer", label: "Populer", emoji: "⭐" },
            { id: "promo", label: "Promo", emoji: "🔥" },
          ]}
        />

        <ProductFilters
          query={query}
          onQueryChange={setQuery}
          activeCategory={activeCat}
          onCategoryChange={setActiveCat}
          sortBy={sortBy}
          onSortChange={setSortBy}
          categories={DEFAULT_CATEGORIES}
        />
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

      {/* Related Products - show for first featured product if any */}
      {products.length > 0 && (
        <FeaturedCarousel
          products={products.filter((p) => p.featured).slice(0, 6)}
          autoScroll={true}
        />
      )}

      {products.length > 0 && products[0] && (
        <RelatedProducts
          products={products}
          currentProduct={products[0]}
          onAddToCart={addToCart}
          limit={4}
          title="Produk yang Mungkin Anda Sukai"
        />
      )}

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
                  <p className="text-xs mt-0.5" style={{ color: COLORS.primary }}>{rupiah(item.price)}</p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2 bg-opacity-50 rounded-lg px-2 py-1" style={{ background: COLORS.surface }}>
                  <button
                    onClick={() => updateCartQty(item.id, item.qty - 1)}
                    className="p-1 rounded transition-colors hover:opacity-70"
                    style={{ color: COLORS.textMuted }}
                    aria-label="Kurangi jumlah"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="text-xs font-semibold w-6 text-center" style={{ color: COLORS.text }}>
                    {item.qty}
                  </span>
                  <button
                    onClick={() => updateCartQty(item.id, item.qty + 1)}
                    className="p-1 rounded transition-colors hover:opacity-70"
                    style={{ color: COLORS.primary }}
                    aria-label="Tambah jumlah"
                  >
                    <Plus size={13} />
                  </button>
                </div>

                {/* Delete Button */}
                <button onClick={() => setRemoveTarget(item)} aria-label="Hapus item" className="p-1 transition-colors hover:opacity-70">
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
