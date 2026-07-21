// ---------------------------------------------------------------------------
// XCodeShop — Dark Gaming Design Tokens (Roblox)
// Compact, powerful, single-accent. No cyan/magenta/purple glow stack.
// ---------------------------------------------------------------------------

export const COLORS = {
  // Backgrounds
  bg: "#0B0D10",
  surface: "#12151C",
  card: "#161A22",
  border: "#242A35",

  // Single accent — Roblox red
  primary: "#E2231A",
  primaryText: "#FFFFFF",

  // Neutral secondary (surfaces / muted actions)
  secondary: "#F5C518",

  // Status
  success: "#22C55E",
  danger: "#EF4444",

  // Text
  text: "#F2F3F5",
  textMuted: "#8B93A7",
};

export const SHADOWS = {
  sm: "0 1px 2px rgba(0,0,0,0.45)",
  md: "0 4px 16px rgba(0,0,0,0.5)",
  lg: "0 8px 28px rgba(0,0,0,0.55)",
  hover: "0 6px 20px rgba(226,35,26,0.18)",
  pressed: "inset 0 1px 3px rgba(0,0,0,0.4)",
  glow: "0 0 20px rgba(226,35,26,0.4), 0 0 40px rgba(226,35,26,0.2)",
  glowSm: "0 0 10px rgba(226,35,26,0.3)",
  glowCyan: "0 0 20px rgba(6,182,212,0.4), 0 0 40px rgba(6,182,212,0.2)",
};

export const GRADIENTS = {
  brand: "linear-gradient(135deg, #E2231A 0%, #B91C14 100%)",
  hero: "linear-gradient(180deg, rgba(11,13,16,0.55) 0%, rgba(11,13,16,0.92) 100%)",
  gold: "linear-gradient(135deg, #F5C518, #D4A017)",
  surface: "linear-gradient(180deg, #161A22 0%, #12151C 100%)",
};

export const FONT_HEADING = "'Space Grotesk', sans-serif";
export const FONT_BODY = "'Outfit', sans-serif";

export function rupiah(n) {
  return "Rp " + Number(n || 0).toLocaleString("id-ID");
}

export function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const s = (totalSeconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
