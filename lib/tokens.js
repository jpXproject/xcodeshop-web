// ---------------------------------------------------------------------------
// XCodeShop — Neumorphic Design Tokens (Dark Sophisticated Theme)
// Premium, modern, sophisticated design system with dark backgrounds
// Single source of truth for colors/typography/helpers
// ---------------------------------------------------------------------------

export const COLORS = {
  // Backgrounds - Dark & Deep
  bg: "#0F1419", // Deep dark background (main)
  surface: "#1A1F2E", // Slightly lighter surface
  card: "#222836", // Dark card background
  border: "#2D3748", // Dark border

  // Primary Actions - Vibrant Cyan/Blue (pops on dark)
  primary: "#00D9FF", // Bright cyan
  primaryText: "#FFFFFF", // White text on primary

  // Secondary Actions - Vibrant Pink (pops on dark)
  secondary: "#FF006E", // Bright magenta pink

  // Status Colors - Vibrant on dark
  success: "#06FFA5", // Bright mint green
  danger: "#FF4757", // Bright red

  // Text - Light colors for readability on dark
  text: "#E8EAED", // Light gray for primary text
  textMuted: "#9CA3AF", // Medium gray for secondary text
};

// Neumorphic Shadows - Dark theme shadows
export const SHADOWS = {
  sm: "0 4px 12px rgba(0, 217, 255, 0.1), 0 2px 4px rgba(0, 0, 0, 0.3)",
  md: "0 8px 24px rgba(0, 217, 255, 0.15), 0 4px 8px rgba(0, 0, 0, 0.4)",
  lg: "0 12px 32px rgba(0, 217, 255, 0.2), 0 6px 12px rgba(0, 0, 0, 0.5)",
  hover: "0 6px 16px rgba(0, 217, 255, 0.15), 0 3px 6px rgba(0, 0, 0, 0.35)",
  pressed: "inset 0 2px 4px rgba(0, 217, 255, 0.1), inset 0 -2px 4px rgba(0, 0, 0, 0.3)",
};

// Gradients - Vibrant on dark
export const GRADIENTS = {
  blue: "linear-gradient(135deg, #00D9FF, #0099CC)",
  pink: "linear-gradient(135deg, #FF006E, #FF3366)",
  purple: "linear-gradient(135deg, #B537FF, #8B00FF)",
  green: "linear-gradient(135deg, #06FFA5, #00CC88)",
  orange: "linear-gradient(135deg, #FFB84D, #FF9500)",
};

export const FONT_HEADING = "'Space Grotesk', sans-serif";
export const FONT_BODY = "'Inter', sans-serif";

export function rupiah(n) {
  return "Rp " + Number(n || 0).toLocaleString("id-ID");
}

export function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const s = (totalSeconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
