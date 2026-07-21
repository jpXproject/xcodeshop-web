"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart, Search } from "lucide-react";
import { COLORS, FONT_HEADING, FONT_BODY, SHADOWS } from "../../lib/tokens";
import { fetchPublicSettings } from "../../lib/settings-service";

const NAV_LINKS = [
  { key: "home", label: "Beranda", href: "/" },
  { key: "track", label: "Lacak", href: "/track" },
];

/**
 * Gaming Header: brand + search + cart with glow effects
 */
export default function Header({
  activePage = null,
  cartCount = 0,
  onCartClick,
  onSearch,
  searchValue,
  maxWidth = "max-w-6xl",
  showSearch = false,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [localQuery, setLocalQuery] = useState(searchValue || "");
  const [settings, setSettings] = useState({ site_name: "XCodeShop", logo_url: "" });

  useEffect(() => {
    fetchPublicSettings().then(setSettings).catch(console.error);
  }, []);

  const handleSearchChange = (value) => {
    setLocalQuery(value);
    onSearch?.(value);
  };

  return (
    <header
      className="sticky top-0 z-40"
      style={{
        background: "rgba(11,13,16,0.95)",
        borderBottom: `1px solid ${COLORS.border}`,
        backdropFilter: "blur(12px)",
        fontFamily: FONT_BODY,
      }}
    >
      <div className={`${maxWidth} mx-auto px-4 sm:px-6 h-14 flex items-center gap-3`}>
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          {settings.logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={settings.logo_url}
              alt={settings.site_name}
              className="w-8 h-8 rounded-md object-cover"
            />
          ) : (
            <div
              className="w-8 h-8 rounded-md flex items-center justify-center font-bold text-sm transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(226,35,26,0.5)]"
              style={{ background: COLORS.primary, color: COLORS.primaryText, fontFamily: FONT_HEADING }}
            >
              XC
            </div>
          )}
          <span
            className="text-base font-semibold tracking-tight hidden xs:inline sm:inline transition-colors duration-200"
            style={{ fontFamily: FONT_HEADING, color: COLORS.text }}
          >
            {settings.site_name || "XCodeShop"}
          </span>
        </Link>

        {showSearch && (
          <div
            className="flex-1 max-w-md mx-auto hidden sm:flex items-center gap-2 rounded-md px-3 h-9 transition-all duration-200"
            style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}
          >
            <Search size={15} style={{ color: COLORS.textMuted }} />
            <input
              type="search"
              value={localQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Cari item Fish It / Robux..."
              className="flex-1 bg-transparent outline-none text-sm placeholder:text-opacity-50"
              style={{ color: COLORS.text }}
            />
          </div>
        )}

        {!showSearch && <div className="flex-1" />}

        <nav className="hidden md:flex items-center gap-5 text-sm mr-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="transition-all duration-200 hover:text-white relative group"
              style={{
                color: activePage === link.key ? COLORS.text : COLORS.textMuted,
                fontWeight: activePage === link.key ? 600 : 400,
              }}
            >
              {link.label}
              <span
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"
                style={{ boxShadow: "0 0 8px rgba(226,35,26,0.6)" }}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {onCartClick && (
            <button
              onClick={onCartClick}
              className="relative w-9 h-9 rounded-md flex items-center justify-center transition-all duration-200 hover:shadow-[0_0_15px_rgba(226,35,26,0.3)]"
              style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}
              aria-label="Keranjang"
            >
              <ShoppingCart size={16} style={{ color: COLORS.text }} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 text-[9px] min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center font-semibold animate-pulse"
                  style={{ background: COLORS.primary, color: COLORS.primaryText, boxShadow: "0 0 10px rgba(226,35,26,0.5)" }}
                >
                  {cartCount}
                </span>
              )}
            </button>
          )}
          <button
            className="md:hidden w-9 h-9 rounded-md flex items-center justify-center"
            style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {showSearch && (
        <div className="sm:hidden px-4 pb-3">
          <div
            className="flex items-center gap-2 rounded-md px-3 h-9"
            style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}
          >
            <Search size={15} style={{ color: COLORS.textMuted }} />
            <input
              type="search"
              value={localQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Cari item..."
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: COLORS.text }}
            />
          </div>
        </div>
      )}

      {menuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3 text-sm" style={{ borderTop: `1px solid ${COLORS.border}` }}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              onClick={() => setMenuOpen(false)}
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
