"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, Trash2, Search, Plus, Minus } from "lucide-react";
import { COLORS, FONT_HEADING, FONT_BODY, rupiah } from "@/lib/tokens";
import { supabase } from "@/lib/supabase";
import { sortProducts, filterProducts } from "@/lib/product-utils";
import { loadCart, saveCart, removeFromCart as removeFromCartService } from "@/lib/cart-service";
import GlobalStyles from "@/components/ui/GlobalStyles";
import Header from "@/components/ui/Header";
import HeroSection from "@/components/ui/HeroSection";
import Footer from "@/components/ui/Footer";
import ProductCard from "@/components/ui/ProductCard";
import { SkeletonProductCard } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import Drawer from "@/components/ui/Drawer";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Button from "@/components/ui/Button";
import CategoryTabs from "@/components/ui/CategoryTabs";
import { ToastProvider, useToast } from "@/components/ui/Toast";

const CATEGORIES = [
  { id: "semua", label: "Semua" },
  { id: "fishit", label: "Fish It" },
  { id: "robux", label: "Robux" },
  { id: "populer", label: "Populer" },
];

function HomepageContent() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("semua");
  const [visibleCount, setVisibleCount] = useState(12);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [removeTarget, setRemoveTarget] = useState(null);
  const { showToast } = useToast();

  useEffect(() => {
    setCart(loadCart());
  }, []);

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

        const transformedProducts = (data || []).map((p) => ({
          ...p,
          cat: [
            p.tag === "Fish It" ? "fishit" : p.tag === "Robux" ? "robux" : "topup",
            p.featured ? "populer" : null,
          ].filter(Boolean),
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
      const updated = existing
        ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...product, qty: 1 }];
      saveCart(updated);
      return updated;
    });
    showToast(`${product.name} ditambahkan`, "success");
  };

  const buyNow = (product) => {
    const updated = [{ ...product, qty: 1 }];
    saveCart(updated);
    setCart(updated);
    router.push(`/order?id=${product.id}`);
  };

  const updateCartQty = (id, newQty) => {
    setCart((prev) => {
      const updated =
        newQty <= 0
          ? prev.filter((i) => i.id !== id)
          : prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, newQty) } : i));
      saveCart(updated);
      return updated;
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => removeFromCartService(prev, id));
    setRemoveTarget(null);
  };

  const goCheckout = () => {
    if (cart.length === 0) return;
    setCartOpen(false);
    router.push("/order");
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  const filtered = useMemo(() => {
    const list = filterProducts(products, activeCat, query);
    return sortProducts(list, "best-selling");
  }, [query, activeCat, products]);

  const visibleProducts = filtered.slice(0, visibleCount);

  return (
    <div className="w-full min-h-screen" style={{ background: COLORS.bg, color: COLORS.text, fontFamily: FONT_BODY }}>
      <GlobalStyles />

      <Header
        activePage="home"
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        showSearch
        searchValue={query}
        onSearch={setQuery}
      />

      <HeroSection
        imageUrl="/header/hero-banner.svg"
        brand="XCodeShop"
        headline="Item Fish It & Robux. Cepat. Aman."
        cta={{
          label: "Belanja Sekarang",
          action: () => {
            document.querySelector('[data-scroll-target="products"]')?.scrollIntoView({ behavior: "smooth" });
          },
        }}
      />

      <section data-scroll-target="products" className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span
                className="w-1 h-5 rounded-full"
                style={{ background: COLORS.primary, boxShadow: "0 0 10px rgba(226,35,26,0.5)" }}
              />
              <h2 className="text-xl sm:text-2xl font-bold" style={{ fontFamily: FONT_HEADING }}>
                Katalog
              </h2>
            </div>
            <p className="text-sm mt-1" style={{ color: COLORS.textMuted }}>
              {loadingProducts ? "Memuat..." : `${filtered.length} produk`}
            </p>
          </div>
          <CategoryTabs categories={CATEGORIES} activeCategory={activeCat} onCategoryChange={setActiveCat} />
        </div>

        {loadingProducts ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonProductCard key={i} />
            ))}
          </div>
        ) : visibleProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {visibleProducts.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={addToCart} onBuyNow={buyNow} />
            ))}
          </div>
        ) : (
          <EmptyState icon={Search} title="Produk tidak ditemukan" description="Coba kata kunci atau kategori lain." />
        )}

        {!loadingProducts && visibleCount < filtered.length && (
          <div className="flex justify-center mt-8">
            <Button variant="secondary" onClick={() => setVisibleCount((v) => v + 12)}>
              Muat Lebih Banyak
            </Button>
          </div>
        )}
      </section>

      <Footer variant="full" />

      <Drawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        title="Keranjang"
        icon={ShoppingCart}
        footer={
          <>
            <div className="flex items-center justify-between mb-3 text-sm">
              <span style={{ color: COLORS.textMuted }}>Total</span>
              <span className="font-semibold" style={{ color: COLORS.secondary }}>
                {rupiah(cartTotal)}
              </span>
            </div>
            <Button variant="primary" fullWidth disabled={cart.length === 0} onClick={goCheckout}>
              Checkout
            </Button>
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
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-lg p-3"
                style={{ background: COLORS.card, border: `1px solid ${COLORS.border}` }}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate" style={{ color: COLORS.text }}>
                    {item.name}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: COLORS.secondary }}>
                    {rupiah(item.price)}
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-md px-2 py-1" style={{ background: COLORS.surface }}>
                  <button
                    onClick={() => updateCartQty(item.id, item.qty - 1)}
                    className="p-1"
                    style={{ color: COLORS.textMuted }}
                    aria-label="Kurangi"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="text-xs font-semibold w-5 text-center">{item.qty}</span>
                  <button
                    onClick={() => updateCartQty(item.id, item.qty + 1)}
                    className="p-1"
                    style={{ color: COLORS.primary }}
                    aria-label="Tambah"
                  >
                    <Plus size={13} />
                  </button>
                </div>

                <button onClick={() => setRemoveTarget(item)} aria-label="Hapus" className="p-1">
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

export default function Homepage() {
  return (
    <ToastProvider>
      <HomepageContent />
    </ToastProvider>
  );
}
