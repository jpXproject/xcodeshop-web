import React from "react";
import { Search, ShoppingCart, Menu } from "lucide-react";
import { COLORS, GRADIENTS, SHADOWS } from "../../lib/tokens";

export default function PremiumHeader({ onSearch, cartCount = 0 }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [searchFocus, setSearchFocus] = React.useState(false);

  return (
    <div
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: `linear-gradient(180deg, ${COLORS.surface} 0%, ${COLORS.surface}E6 100%)`,
        boxShadow: "0 8px 32px rgba(0, 217, 255, 0.15)",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Top Row - Logo & Icons */}
        <div className="flex items-center justify-between mb-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="text-2xl font-bold"
              style={{
                background: GRADIENTS.blue,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              🐟 Toko Item & Robux
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            {/* Cart Icon */}
            <button
              className="relative p-2 rounded-lg transition-all"
              style={{
                background: "rgba(0, 217, 255, 0.1)",
                border: "1px solid rgba(0, 217, 255, 0.3)",
              }}
            >
              <ShoppingCart size={20} style={{ color: COLORS.primary }} />
              {cartCount > 0 && (
                <span
                  className="absolute top-0 right-0 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center text-white"
                  style={{ background: COLORS.secondary }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg transition-all md:hidden"
              style={{
                background: "rgba(255, 0, 110, 0.1)",
                border: "1px solid rgba(255, 0, 110, 0.3)",
              }}
            >
              <Menu size={20} style={{ color: COLORS.secondary }} />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div
          className="relative mb-4 transition-all duration-300"
          style={{
            background: `linear-gradient(135deg, rgba(0, 217, 255, 0.05), rgba(255, 0, 110, 0.05))`,
            border: searchFocus
              ? `2px solid ${COLORS.primary}`
              : `1px solid ${COLORS.border}`,
            borderRadius: "12px",
            boxShadow: searchFocus
              ? `0 0 20px rgba(0, 217, 255, 0.3)`
              : "none",
          }}
        >
          <div className="flex items-center gap-3 px-4 py-3">
            <Search size={20} style={{ color: COLORS.primary }} />
            <input
              type="text"
              placeholder="Cari item atau Robux..."
              onChange={(e) => onSearch?.(e.target.value)}
              onFocus={() => setSearchFocus(true)}
              onBlur={() => setSearchFocus(false)}
              className="flex-1 bg-transparent outline-none text-sm"
              style={{
                color: COLORS.text,
              }}
            />
          </div>
        </div>

        {/* Info Bar */}
        <div className="hidden sm:grid grid-cols-4 gap-3">
          {/* Item 1 */}
          <div
            className="p-3 rounded-lg flex items-center gap-2 transition-all hover:scale-105"
            style={{
              background: `linear-gradient(135deg, rgba(6, 255, 165, 0.1), rgba(0, 204, 136, 0.05))`,
              border: `1px solid rgba(6, 255, 165, 0.2)`,
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
              style={{ background: "rgba(6, 255, 165, 0.2)" }}
            >
              ✓
            </div>
            <div className="text-xs">
              <div style={{ color: COLORS.primary, fontWeight: "600" }}>
                AMAN
              </div>
              <div style={{ color: COLORS.textMuted, fontSize: "0.7rem" }}>
                Terpercaya
              </div>
            </div>
          </div>

          {/* Item 2 */}
          <div
            className="p-3 rounded-lg flex items-center gap-2 transition-all hover:scale-105"
            style={{
              background: `linear-gradient(135deg, rgba(181, 55, 255, 0.1), rgba(139, 0, 255, 0.05))`,
              border: `1px solid rgba(181, 55, 255, 0.2)`,
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
              style={{ background: "rgba(181, 55, 255, 0.2)" }}
            >
              💎
            </div>
            <div className="text-xs">
              <div style={{ color: "#B537FF", fontWeight: "600" }}>
                HARGA
              </div>
              <div style={{ color: COLORS.textMuted, fontSize: "0.7rem" }}>
                Murah
              </div>
            </div>
          </div>

          {/* Item 3 */}
          <div
            className="p-3 rounded-lg flex items-center gap-2 transition-all hover:scale-105"
            style={{
              background: `linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(0, 153, 204, 0.05))`,
              border: `1px solid rgba(0, 217, 255, 0.2)`,
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
              style={{ background: "rgba(0, 217, 255, 0.2)" }}
            >
              ⚡
            </div>
            <div className="text-xs">
              <div style={{ color: COLORS.primary, fontWeight: "600" }}>
                PROSES
              </div>
              <div style={{ color: COLORS.textMuted, fontSize: "0.7rem" }}>
                Instan
              </div>
            </div>
          </div>

          {/* Item 4 */}
          <div
            className="p-3 rounded-lg flex items-center gap-2 transition-all hover:scale-105"
            style={{
              background: `linear-gradient(135deg, rgba(255, 180, 77, 0.1), rgba(255, 149, 0, 0.05))`,
              border: `1px solid rgba(255, 180, 77, 0.2)`,
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
              style={{ background: "rgba(255, 180, 77, 0.2)" }}
            >
              🏦
            </div>
            <div className="text-xs">
              <div style={{ color: "#FFB84D", fontWeight: "600" }}>
                BAYAR
              </div>
              <div style={{ color: COLORS.textMuted, fontSize: "0.7rem" }}>
                Via QRIS
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            className="mt-4 p-4 rounded-lg md:hidden grid grid-cols-2 gap-2"
            style={{
              background: `linear-gradient(135deg, rgba(0, 217, 255, 0.05), rgba(255, 0, 110, 0.05))`,
              border: `1px solid ${COLORS.border}`,
            }}
          >
            <div className="text-xs font-bold" style={{ color: COLORS.primary }}>
              ✓ AMAN Terpercaya
            </div>
            <div className="text-xs font-bold" style={{ color: "#B537FF" }}>
              💎 HARGA Murah
            </div>
            <div className="text-xs font-bold" style={{ color: COLORS.primary }}>
              ⚡ PROSES Instan
            </div>
            <div className="text-xs font-bold" style={{ color: "#FFB84D" }}>
              🏦 BAYAR QRIS
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
