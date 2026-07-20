"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard, Package, ShoppingBag, Tags, Image as ImageIcon,
  Ticket, Settings as SettingsIcon, Waves, ExternalLink,
} from "lucide-react";
import { COLORS, FONT_HEADING } from "../../lib/tokens";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/banner", label: "Banner", icon: ImageIcon },
  { href: "/admin/coupons", label: "Coupons", icon: Ticket },
  { href: "/admin/settings", label: "Settings", icon: SettingsIcon },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="w-60 shrink-0 h-screen sticky top-0 flex flex-col"
      style={{ background: COLORS.surface, borderRight: `1px solid ${COLORS.border}` }}
    >
      <div className="h-16 flex items-center gap-2 px-5" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})` }}
        >
          <Waves size={17} color="#0D0D0D" strokeWidth={2.2} />
        </div>
        <span className="text-sm font-semibold" style={{ fontFamily: FONT_HEADING }}>XCodeShop Admin</span>
      </div>

      <nav className="flex-1 py-4 px-3 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors"
              style={{
                background: active ? "rgba(244,180,0,0.1)" : "transparent",
                color: active ? COLORS.primary : COLORS.textMuted,
              }}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3" style={{ borderTop: `1px solid ${COLORS.border}` }}>
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
          style={{ color: COLORS.textMuted }}
        >
          <ExternalLink size={14} /> Lihat Website
        </Link>
      </div>
    </aside>
  );
}
