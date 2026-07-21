import React from "react";
import { COLORS } from "../../lib/tokens";

// padding: "none" | "sm" | "md" | "lg"
export default function Card({
  children,
  padding = "md",
  hover = false,
  highlighted = false,
  className = "",
  style = {},
  onClick,
}) {
  const paddings = { none: "", sm: "p-3", md: "p-5", lg: "p-6" };

  return (
    <div
      onClick={onClick}
      className={`rounded-xl transition-all duration-300 ${paddings[padding]} ${hover ? "hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]" : ""} ${className}`}
      style={{
        background: COLORS.card,
        border: `1px solid ${highlighted ? COLORS.primary : COLORS.border}`,
        boxShadow: highlighted ? "0 0 20px rgba(226,35,26,0.2)" : "0 4px 20px rgba(0,0,0,0.2)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
