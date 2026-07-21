import React from "react";
import { COLORS } from "../../lib/tokens";

// variant: "primary" | "secondary" | "outline" | "ghost" | "danger"
// size: "sm" | "md"
export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  onClick,
  type = "button",
  className = "",
  style = {},
}) {
  const sizeClasses = size === "sm" ? "text-xs py-2 px-3.5" : "text-sm py-2.5 px-5";

  const variants = {
    primary: {
      background: COLORS.primary,
      color: COLORS.primaryText,
      border: "1px solid transparent",
      boxShadow: "0 4px 14px rgba(226,35,26,0.3)",
    },
    secondary: { background: COLORS.surface, color: COLORS.text, border: `1px solid ${COLORS.border}` },
    outline: { background: "transparent", color: COLORS.text, border: `1px solid ${COLORS.border}` },
    ghost: { background: "transparent", color: COLORS.textMuted, border: "1px solid transparent" },
    danger: { background: COLORS.danger, color: "#2A0A0A", border: "1px solid transparent" },
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 ${sizeClasses} ${fullWidth ? "w-full" : ""} ${className}`}
      style={{ ...variants[variant], ...style }}
    >
      {LeftIcon && <LeftIcon size={size === "sm" ? 13 : 15} />}
      {children}
      {RightIcon && <RightIcon size={size === "sm" ? 13 : 15} />}
    </button>
  );
}
