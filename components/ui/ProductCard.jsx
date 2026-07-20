import React from "react";
import { Sparkles, Flame, Zap, Waves } from "lucide-react";
import { COLORS, rupiah } from "../../lib/tokens";
import Badge from "./Badge";

function ProductGlyph({ glyph }) {
  const props = { size: 28, strokeWidth: 1.6, style: { color: COLORS.primary } };
  switch (glyph) {
    case "spin": return <Sparkles {...props} />;
    case "luck": return <Flame {...props} />;
    case "robux": return <Zap {...props} />;
    default: return <Waves {...props} />;
  }
}

const STOCK_META = {
  ready: { label: "Tersedia", color: COLORS.success },
  limited: { label: "Terbatas", color: COLORS.secondary },
  habis: { label: "Habis", color: COLORS.danger },
};

export default function ProductCard({ product, onAddToCart, onBuyNow }) {
  const stock = STOCK_META[product.stock] || STOCK_META.ready;
  const soldOut = product.stock === "habis";

  return (
    <div
      className="group relative rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{ background: COLORS.card, border: `1px solid ${COLORS.border}` }}
    >
      {product.featured && (
        <Badge variant="primary" bold className="absolute top-2 left-2 z-10">UNGGULAN</Badge>
      )}

      <div
        className="h-28 flex items-center justify-center relative"
        style={{
          background: `radial-gradient(circle at 30% 20%, ${COLORS.surface}, ${COLORS.bg})`,
          borderBottom: `1px solid ${COLORS.border}`,
        }}
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ background: "rgba(244,180,0,0.08)", border: `1px solid rgba(244,180,0,0.25)` }}
        >
          <ProductGlyph glyph={product.glyph} />
        </div>
      </div>

      <div className="p-3.5 flex flex-col gap-1.5">
        <Badge variant="default" shape="rounded">{product.tag}</Badge>

        <h3 className="text-sm font-medium leading-snug line-clamp-2 min-h-[2.5rem]" style={{ color: COLORS.text }}>
          {product.name}
        </h3>

        <div className="flex items-center justify-between">
          <span className="text-base font-semibold" style={{ color: COLORS.primary }}>{rupiah(product.price)}</span>
          <span className="text-[11px]" style={{ color: COLORS.textMuted }}>{product.sold} terjual</span>
        </div>

        <div className="flex items-center gap-1.5 mb-1">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: stock.color }} />
          <span className="text-[11px]" style={{ color: stock.color }}>{stock.label}</span>
        </div>

        <div className="flex gap-2 mt-1">
          <button
            disabled={soldOut}
            onClick={() => onAddToCart && onAddToCart(product)}
            className="flex-1 text-xs font-medium py-2 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: COLORS.surface, color: COLORS.text, border: `1px solid ${COLORS.border}` }}
          >
            Keranjang
          </button>
          <button
            disabled={soldOut}
            onClick={() => onBuyNow && onBuyNow(product)}
            className="flex-1 text-xs font-semibold py-2 rounded-lg transition-transform active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: soldOut ? COLORS.border : COLORS.primary, color: soldOut ? COLORS.textMuted : COLORS.primaryText }}
          >
            Beli
          </button>
        </div>
      </div>
    </div>
  );
}
