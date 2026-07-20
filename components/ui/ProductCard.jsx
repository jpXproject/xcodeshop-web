import React from "react";
import { Waves, ShoppingCart as CartIcon } from "lucide-react";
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
      className="group relative rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
      style={{
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
      }}
    >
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

        {!imageError && imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={product.image_alt || product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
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

      <div className="p-3 flex flex-col gap-2 flex-1">
        <p className="text-[10px] uppercase tracking-wide font-medium" style={{ color: COLORS.textMuted }}>
          {product.tag || "Item"}
        </p>
        <h3
          className="text-sm font-semibold leading-snug line-clamp-2 min-h-[2.4rem]"
          style={{ color: COLORS.text, fontFamily: FONT_HEADING }}
        >
          {product.name}
        </h3>

        <div className="flex items-end justify-between mt-auto gap-2">
          <div>
            <p className="text-sm font-bold" style={{ color: COLORS.secondary }}>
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
            className="flex-1 text-xs font-medium py-2 rounded-md flex items-center justify-center gap-1 disabled:opacity-40"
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
            className="flex-[2] text-xs font-bold py-2 rounded-md disabled:opacity-40 active:scale-95 transition-transform"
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
