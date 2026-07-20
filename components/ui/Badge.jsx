import React from "react";
import { COLORS } from "../../lib/tokens";

// variant: "default" | "primary" | "success" | "danger" | "muted"
// shape: "pill" (rounded-full) | "rounded" (rounded-md, used for small tag labels)
export default function Badge({ children, variant = "default", shape = "pill", bold = false, dot = false, className = "" }) {
  const variants = {
    default: { background: COLORS.surface, color: COLORS.textMuted, border: `1px solid ${COLORS.border}` },
    primary: { background: COLORS.primary, color: COLORS.primaryText, border: "1px solid transparent" },
    success: { background: "rgba(34,197,94,0.08)", color: COLORS.success, border: `1px solid rgba(34,197,94,0.25)` },
    danger: { background: "rgba(239,68,68,0.08)", color: COLORS.danger, border: `1px solid rgba(239,68,68,0.3)` },
    muted: { background: "transparent", color: COLORS.textMuted, border: `1px solid ${COLORS.border}` },
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[10px] ${bold ? "font-semibold" : "font-medium"} px-2 py-0.5 ${shape === "pill" ? "rounded-full" : "rounded-md"} tracking-wide w-fit ${className}`}
      style={variants[variant]}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full" style={{ background: variants[variant].color }} />}
      {children}
    </span>
  );
}
