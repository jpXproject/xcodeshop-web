import React from "react";
import { COLORS } from "../../lib/tokens";

export default function CategoryChip({ label, active = false, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-xs font-medium px-3.5 py-1.5 rounded-full transition-colors"
      style={{
        background: active ? COLORS.primary : COLORS.surface,
        color: active ? COLORS.primaryText : COLORS.textMuted,
        border: `1px solid ${active ? COLORS.primary : COLORS.border}`,
      }}
    >
      {label}
    </button>
  );
}
