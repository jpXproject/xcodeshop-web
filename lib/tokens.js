// ---------------------------------------------------------------------------
// XCodeShop — Design tokens
// Single source of truth for colors/typography/helpers. Every UI component
// and page imports from here instead of redefining values locally.
// ---------------------------------------------------------------------------

export const COLORS = {
  bg: "#0D0D0D",
  surface: "#171717",
  card: "#1F1F1F",
  border: "#2C2C2C",
  primary: "#F4B400",
  primaryText: "#241900", // text color used on top of primary-colored surfaces
  secondary: "#FF8C00",
  success: "#22C55E",
  danger: "#EF4444",
  text: "#FFFFFF",
  textMuted: "#B0B0B0",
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
