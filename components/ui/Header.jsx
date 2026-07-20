"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Waves, Menu, X, ShoppingCart } from "lucide-react";
import { COLORS, FONT_HEADING } from "../../lib/tokens";

const NAV_LINKS = [
  { key: "home", label: "Beranda", href: "/" },
  { key: "track", label: "Lacak Pesanan", href: "/track" },
  { key: "contact", label: "Kontak", href: "#contact" },
];

// activePage: "home" | "track" | "contact" | null
// Pass cartCount + onCartClick to show the cart button; omit onCartClick to hide it.
export default function Header({ activePage = null, cartCount = 0, onCartClick, maxWidth = "max-w-6xl" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-30 backdrop-blur-md"
      style={{ background: "rgba(13,13,13,0.85)", borderBottom: `1px solid ${COLORS.border}` }}
    >
      <div className={`${maxWidth} mx-auto px-4 sm:px-6 h-16 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})` }}
          >
            <Waves size={17} color="#0D0D0D" strokeWidth={2.2} />
          </div>
          <span className="text-lg font-semibold tracking-tight" style={{ fontFamily: FONT_HEADING }}>
            XCodeShop
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-sm">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="hover:text-white transition-colors"
              style={{ color: activePage === link.key ? COLORS.text : COLORS.textMuted }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {onCartClick && (
            <button
              onClick={onCartClick}
              className="relative w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
              style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}
              aria-label="Keranjang"
            >
              <ShoppingCart size={16} style={{ color: COLORS.text }} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-semibold"
                  style={{ background: COLORS.primary, color: COLORS.primaryText }}
                >
                  {cartCount}
                </span>
              )}
            </button>
          )}
          <button
            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3 text-sm">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              style={{ color: activePage === link.key ? COLORS.text : COLORS.textMuted }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
