"use client";

import React from "react";
import { COLORS } from "@/lib/tokens";
import ProductCard from "./ui/ProductCard";
import SectionTitle from "./ui/SectionTitle";
import EmptyState from "./ui/EmptyState";
import { Package } from "lucide-react";

/**
 * RelatedProducts Component
 * Displays products from the same category as current product
 * Used on product detail pages (future) or as a widget
 */
export default function RelatedProducts({
  products,
  currentProduct,
  onAddToCart,
  limit = 4,
  title = "Produk Terkait",
}) {
  if (!currentProduct || !products) {
    return null;
  }

  // Get related products from the same category
  const relatedProducts = products.filter(
    (p) =>
      p.id !== currentProduct.id &&
      p.cat &&
      Array.isArray(p.cat) &&
      Array.isArray(currentProduct.cat) &&
      p.cat.some((cat) => currentProduct.cat.includes(cat))
  );

  // Limit results
  const displayed = relatedProducts.slice(0, limit);

  if (displayed.length === 0) {
    return (
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <SectionTitle title={title} />
        <EmptyState
          icon={Package}
          title="Tidak ada produk terkait"
          description="Produk sejenis tidak tersedia saat ini."
        />
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <SectionTitle title={title} />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {displayed.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}
