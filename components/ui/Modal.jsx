import React from "react";
import { X } from "lucide-react";
import { COLORS, FONT_HEADING } from "../../lib/tokens";

export default function Modal({ open, onClose, title, children, maxWidth = "24rem" }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: "rgba(0,0,0,0.6)" }}
      onClick={onClose}
    >
      <div
        className="w-full rounded-xl p-5"
        style={{ maxWidth, background: COLORS.surface, border: `1px solid ${COLORS.border}` }}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold" style={{ color: COLORS.text, fontFamily: FONT_HEADING }}>
              {title}
            </h3>
            <button onClick={onClose} aria-label="Tutup">
              <X size={17} style={{ color: COLORS.textMuted }} />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
