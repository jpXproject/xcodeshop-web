import React from "react";
import { Waves, ShoppingCart as CartIcon, Zap } from "lucide-react";
import { COLORS, FONT_HEADING, rupiah } from "../../lib/tokens";

function ProductGlyph({ glyph }) {
  return <Waves size={28} strokeWidth={1.6} style={{ color: COLORS.primary }} />;
}

const STOCK_META = {
  ready: { label: "Ready", color: COLORS.success },
  limited: { label: "Limited", color: COLORS.secondary },
  habis: { label: "Habis", color: COLORS.danger },
};

export default function ProductCard({ product, onAddToCart, onBuyNow }) {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const [imageError, setImageError] = React.useState(false);

  const stock = STOCK_META[product.stock] || STOCK_META.ready;
  const soldOut = product.stock === "habis";
  const imageUrl = product.image_url || null;

  return (
    <article
      className="group relative rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
      style={{
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      }}
    >
      {/* Glow effect on hover */}
      <div
        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          boxShadow: "0 0 30px rgba(226,35,26,0.15), inset 0 0 30px rgba(226,35,26,0.05)",
        }}
      />

      <div
        className="relative w-full aspect-square overflow-hidden"
        style={{ background: COLORS.surface, borderBottom: `1px solid ${COLORS.border}` }}
      >
        <span
          className="absolute top-2 right-2 z-10 text-[10px] font-semibold px-1.5 py-0.5 rounded"
          style={{ background: "rgba(0,0,0,0.65)", color: stock.color }}
        >
          {stock.label}
        </span>

        {/* Featured badge */}
        {product.featured && (
          <span
            className="absolute top-2 left-2 z-10 text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5"
            style={{
              background: "rgba(226,35,26,0.9)",
              color: COLORS.primaryText,
              boxShadow: "0 0 10px rgba(226,35,26,0.4)",
            }}
          >
            <Zap size={9} /> HOT
          </span>
        )}

        {!imageError && imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={product.image_alt || product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            style={{ opacity: imageLoaded ? 1 : 0 }}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <ProductGlyph glyph={product.glyph} />
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col gap-2 flex-1 relative z-10">
        <p className="text-[10px] uppercase tracking-wide font-medium" style={{ color: COLORS.textMuted }}>
          {product.tag || "Item"}
        </p>
        <h3
          className="text-sm font-semibold leading-snug line-clamp-2 min-h-[2.4rem] transition-colors duration-200 group-hover:text-white"
          style={{ color: COLORS.text, fontFamily: FONT_HEADING }}
        >
          {product.name}
        </h3>

        <div className="flex items-end justify-between mt-auto gap-2">
          <div>
            <p className="text-sm font-bold" style={{ color: COLORS.secondary, textShadow: "0 0 10px rgba(245,197,24,0.3)" }}>
              {rupiah(product.price)}
            </p>
            <p className="text-[10px]" style={{ color: COLORS.textMuted }}>
              {product.sold || 0} terjual
            </p>
          </div>
        </div>

        <div className="flex gap-1.5 mt-1">
          <button
            disabled={soldOut}
            onClick={() => onAddToCart?.(product)}
            className="flex-1 text-xs font-medium py-2 rounded-md flex items-center justify-center gap-1 disabled:opacity-40 transition-all duration-200 hover:bg-opacity-80"
            style={{
              background: COLORS.surface,
              color: COLORS.text,
              border: `1px solid ${COLORS.border}`,
            }}
            aria-label="Tambah ke keranjang"
          >
            <CartIcon size={13} />
          </button>
          <button
            disabled={soldOut}
            onClick={() => onBuyNow?.(product)}
            className="flex-[2] text-xs font-bold py-2 rounded-md disabled:opacity-40 active:scale-95 transition-all duration-200 hover:shadow-[0_0_15px_rgba(226,35,26,0.4)]"
            style={{
              background: soldOut ? COLORS.border : COLORS.primary,
              color: COLORS.primaryText,
            }}
          >
            {soldOut ? "Habis" : "Beli"}
          </button>
        </div>
      </div>
    </article>
  );
}
