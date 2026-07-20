import React from "react";
import { COLORS, FONT_HEADING } from "../../lib/tokens";

// align: "left" | "center"
export default function SectionTitle({ title, subtitle, align = "left", icon: Icon, className = "" }) {
  return (
    <div className={`mb-4 ${align === "center" ? "text-center" : "text-left"} ${className}`}>
      <h2
        className="text-lg font-semibold flex items-center gap-2"
        style={{ color: COLORS.text, fontFamily: FONT_HEADING, justifyContent: align === "center" ? "center" : "flex-start" }}
      >
        {Icon && <Icon size={18} style={{ color: COLORS.primary }} />}
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs mt-1" style={{ color: COLORS.textMuted }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
