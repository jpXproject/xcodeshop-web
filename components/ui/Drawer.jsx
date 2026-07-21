import React from "react";
import { X } from "lucide-react";
import { COLORS, FONT_HEADING } from "../../lib/tokens";

// side: "right" | "left"
export default function Drawer({ open, onClose, title, icon: Icon, side = "right", children, footer }) {
  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-40 flex ${side === "right" ? "justify-end" : "justify-start"}`}
      style={{ background: "rgba(0,0,0,0.6)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm h-full flex flex-col animate-slide-in"
        style={{
          background: COLORS.surface,
          [side === "right" ? "borderLeft" : "borderRight"]: `1px solid ${COLORS.border}`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
          <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: COLORS.text, fontFamily: FONT_HEADING }}>
            {Icon && <Icon size={16} style={{ color: COLORS.primary }} />}
            {title}
          </h3>
          <button onClick={onClose} aria-label="Tutup">
            <X size={18} style={{ color: COLORS.textMuted }} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>

        {footer && (
          <div className="px-5 py-4" style={{ borderTop: `1px solid ${COLORS.border}` }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
