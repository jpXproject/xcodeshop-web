import React from "react";
import { Sparkles, Flame, Zap, Waves, AlertCircle, Star, ShoppingCart as CartIcon } from "lucide-react";
import { COLORS, SHADOWS, GRADIENTS } from "../../lib/tokens";
import Badge from "./Badge";

function ProductGlyph({ glyph }) {
  const props = { size: 28, strokeWidth: 1.6, style: { color: COLORS.primary } };
  switch (glyph) {
    case "spin": return <Sparkles {...props} />;
    case "luck": return <Flame {...props} />;
    case "robux": return <Zap {...props} />;
    case "fishit": return <Sparkles {...props} />;
    default: return <Waves {...props} />;
  }
}

const STOCK_META = {
  ready: { label: "Tersedia", color: "#C1E4C3", textColor: "#2C3E50" },
  limited: { label: "Terbatas", color: "#FFD89B", textColor: "#2C3E50" },
  habis: { label: "Habis", color: "#F5C8C7", textColor: "#2C3E50" },
};

const RARITY_COLORS = {
  common: { bg: "#E8E8E8", text: "#666666", badge: "⭐" },
  uncommon: { bg: "#C1E4C3", text: "#2C3E50", badge: "✨" },
  rare: { bg: "#A8D8EA", text: "#FFFFFF", badge: "💎" },
  epic: { bg: "#D4A5FF", text: "#FFFFFF", badge: "👑" },
  legendary: { bg: "#FFD89B", text: "#2C3E50", badge: "🔥" },
  limited: { bg: "#F2B9D8", text: "#FFFFFF", badge: "🎁" },
};

export default function ProductCard({ product, onAddToCart, onBuyNow }) {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const [imageError, setImageError] = React.useState(false);
  const [isHovering, setIsHovering] = React.useState(false);

  const stock = STOCK_META[product.stock] || STOCK_META.ready;
  const soldOut = product.stock === "habis";
  const rarity = RARITY_COLORS[product.rarity] || RARITY_COLORS.common;

  // Determine if Best Seller (500+ sold)
  const isBestSeller = product.sold >= 500;
  // Determine if Popular (featured or 100+ sold)
  const isPopular = product.featured || product.sold >= 100;
  // Determine if Limited Stock
  const isLimitedStock = product.stock === "limited";

  // Image URL
  const imageUrl = product.image_url || `/products/placeholder.png`;

  // Rating display
  const rating = product.rating || 0;
  const reviewCount = product.review_count || 0;

  return (
    <div
      className="group relative rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2"
      style={{
        background: COLORS.card,
        boxShadow: isHovering ? SHADOWS.md : SHADOWS.sm,
        border: `1px solid ${COLORS.border}`,
      }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Top-left: Rarity Badge */}
      <div className="absolute top-3 left-3 z-20">
        <div
          className="px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1"
          style={{
            background: rarity.bg,
            color: rarity.text,
          }}
        >
          <span>{rarity.badge}</span>
          <span className="capitalize">{product.rarity || "common"}</span>
        </div>
      </div>

      {/* Top-right: Stock Status */}
      <div className="absolute top-3 right-3 z-20">
        <div
          className="px-3 py-1.5 rounded-full text-xs font-bold"
          style={{
            background: stock.color,
            color: stock.textColor,
            border: `1px solid ${stock.textColor}20`,
          }}
        >
          {stock.label}
        </div>
      </div>

      {/* Product Image */}
      <div
        className="relative w-full h-48 overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center transition-all duration-300"
        style={{
          borderBottom: `1px solid ${COLORS.border}`,
        }}
      >
        {/* Loading skeleton */}
        {!imageLoaded && !imageError && (
          <div
            className="absolute inset-0 animate-pulse"
            style={{ background: `linear-gradient(90deg, ${COLORS.border} 25%, transparent 50%, ${COLORS.border} 75%)` }}
          />
        )}

        {/* Main image with lazy loading */}
        {!imageError && (
          <img
            src={imageUrl}
            alt={product.image_alt || product.name}
            className="w-full h-full object-cover transition-transform duration-500"
            style={{
              transform: isHovering ? "scale(1.1) rotate(2deg)" : "scale(1) rotate(0deg)",
              opacity: imageLoaded ? 1 : 0,
            }}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            loading="lazy"
          />
        )}

        {/* Fallback icon if image fails */}
        {imageError && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: `${COLORS.primary}20` }}
          >
            <ProductGlyph glyph={product.glyph} />
          </div>
        )}

        {/* Hover overlay effect */}
        {isHovering && imageLoaded && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(135deg, transparent 0%, ${COLORS.primary}15 100%)`,
            }}
          />
        )}
      </div>

      <div className="p-4 flex flex-col gap-2">
        {/* Category Badge */}
        <div className="flex items-center gap-2">
          <Badge variant="default" shape="rounded" className="text-xs">
            {product.tag}
          </Badge>
          {isBestSeller && (
            <Badge variant="danger" bold className="text-xs inline-flex">
              🔥 Best
            </Badge>
          )}
          {isPopular && !isBestSeller && (
            <Badge variant="primary" bold className="text-xs inline-flex">
              ⭐ Popular
            </Badge>
          )}
        </div>

        {/* Product Name */}
        <h3
          className="text-sm font-semibold leading-snug line-clamp-2 min-h-[2.5rem] transition-colors duration-200"
          style={{
            color: isHovering ? COLORS.primary : COLORS.text,
          }}
        >
          {product.name}
        </h3>

        {/* Rating & Reviews */}
        {(rating > 0 || reviewCount > 0) && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  style={{
                    fill: i < Math.round(rating) ? COLORS.primary : COLORS.border,
                    color: i < Math.round(rating) ? COLORS.primary : COLORS.border,
                  }}
                />
              ))}
            </div>
            <span className="text-xs" style={{ color: COLORS.textMuted }}>
              ({reviewCount})
            </span>
          </div>
        )}

        {/* Price & Sold Count */}
        <div className="flex items-center justify-between mt-1">
          <div
            className="text-lg font-bold px-3 py-1 rounded-lg transition-all duration-300"
            style={{
              background: isHovering ? GRADIENTS.pink : GRADIENTS.blue,
              color: "#FFFFFF",
              transform: isHovering ? "scale(1.05)" : "scale(1)",
            }}
          >
            Rp {(product.price || 0).toLocaleString("id-ID")}
          </div>
          <span className="text-xs" style={{ color: COLORS.textMuted }}>
            {product.sold || 0} terjual
          </span>
        </div>

        {/* Inventory Indicator */}
        {product.inventory_quantity !== undefined && (
          <div className="flex flex-col gap-1">
            {/* Inventory bar */}
            <div
              className="relative h-1.5 rounded-full overflow-hidden"
              style={{ background: COLORS.border }}
            >
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${Math.min(100, (product.inventory_quantity / 100) * 100)}%`,
                  background:
                    product.inventory_quantity === 0
                      ? "#F5C8C7"
                      : product.inventory_quantity <= 5
                      ? "#FFD89B"
                      : "#C1E4C3",
                }}
              />
            </div>
            {/* Inventory text */}
            <div className="flex items-center justify-between">
              <span className="text-xs" style={{ color: COLORS.textMuted }}>
                Stok: {product.inventory_quantity}
              </span>
              {product.inventory_quantity === 0 && (
                <span className="text-xs font-bold flex items-center gap-1" style={{ color: "#F5C8C7" }}>
                  <AlertCircle size={10} /> Habis
                </span>
              )}
              {product.inventory_quantity > 0 && product.inventory_quantity <= 5 && (
                <span className="text-xs font-bold" style={{ color: "#FFD89B" }}>
                  ⚠️ Terbatas
                </span>
              )}
            </div>
          </div>
        )}

        {/* Limited Stock Warning */}
        {isLimitedStock && !soldOut && !product.inventory_quantity && (
          <div className="text-xs font-medium" style={{ color: "#FFD89B" }}>
            ⚠️ Stok terbatas - pesan sekarang!
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 mt-3">
          <button
            disabled={soldOut}
            onClick={() => onAddToCart && onAddToCart(product)}
            className="flex-1 text-xs font-medium py-2.5 rounded-lg transition-all flex items-center justify-center gap-1"
            style={{
              background: COLORS.card,
              color: COLORS.text,
              border: `1.5px solid ${isHovering ? COLORS.primary : COLORS.border}`,
              boxShadow: isHovering ? SHADOWS.hover : SHADOWS.sm,
              opacity: soldOut ? 0.4 : 1,
              cursor: soldOut ? "not-allowed" : "pointer",
              transform: isHovering ? "translateY(-1px)" : "translateY(0)",
            }}
          >
            <CartIcon size={14} />
            Keranjang
          </button>
          <button
            disabled={soldOut}
            onClick={() => onBuyNow && onBuyNow(product)}
            className="flex-1 text-xs font-bold py-2.5 rounded-lg transition-all active:scale-95"
            style={{
              background: soldOut ? COLORS.border : isHovering ? GRADIENTS.pink : COLORS.primary,
              color: "#FFFFFF",
              boxShadow: isHovering ? SHADOWS.md : SHADOWS.sm,
              opacity: soldOut ? 0.4 : 1,
              cursor: soldOut ? "not-allowed" : "pointer",
              transform: isHovering ? "translateY(-2px)" : "translateY(0)",
            }}
          >
            {soldOut ? "Habis" : "Beli"}
          </button>
        </div>
      </div>
    </div>
  );
}
