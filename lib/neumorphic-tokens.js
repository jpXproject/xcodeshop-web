/**
 * Neumorphic Design System - Pastel Color Theme
 * Premium, modern, sophisticated design tokens for XCodeShop
 */

export const NEUMORPHIC_COLORS = {
  // Primary Background - Soft Cream
  bg: "#F8F9FA", // Very light gray-blue
  bgSecondary: "#FFFFFF", // Pure white for cards

  // Text Colors
  text: "#2C3E50", // Dark blue-gray
  textMuted: "#7F8C8D", // Medium gray
  textLight: "#ECF0F1", // Very light text

  // Primary Actions - Soft Blue
  primary: "#A8D8EA", // Soft cyan-blue
  primaryDark: "#7FB3D5", // Darker soft blue
  primaryLight: "#C9E4FF", // Lighter soft blue
  primaryText: "#FFFFFF",

  // Secondary - Soft Pink
  secondary: "#F2B9D8", // Soft pink
  secondaryDark: "#E695C0", // Darker soft pink
  secondaryLight: "#F5D5E3", // Lighter soft pink

  // Success - Soft Green
  success: "#C1E4C3", // Soft green
  successDark: "#98D99B", // Darker soft green
  successLight: "#E8F5E9", // Lighter soft green

  // Warning - Soft Orange
  warning: "#FFD89B", // Soft orange
  warningDark: "#F5B041", // Darker soft orange
  warningLight: "#FFE8C6", // Lighter soft orange

  // Danger - Soft Red
  danger: "#F5C8C7", // Soft red
  dangerDark: "#E8959E", // Darker soft red
  dangerLight: "#FADDD1", // Lighter soft red

  // Neutral - Soft Gray
  neutral: "#E8E8E8", // Soft gray
  neutralDark: "#D0D0D0", // Darker soft gray
  neutralLight: "#F5F5F5", // Lighter soft gray

  // Accents
  accent1: "#D4EFDF", // Soft mint
  accent2: "#E8DAEF", // Soft lavender
  accent3: "#FCF3CF", // Soft cream yellow
  accent4: "#FADBD8", // Soft peach

  // For gradients & special effects
  gradient: {
    blue: ["#A8D8EA", "#7FB3D5"], // Soft blue gradient
    pink: ["#F2B9D8", "#E695C0"], // Soft pink gradient
    purple: ["#D4A5FF", "#C477E3"], // Soft purple gradient
    green: ["#C1E4C3", "#98D99B"], // Soft green gradient
  },
};

/**
 * Neumorphic Shadow System
 * Soft, subtle shadows for depth without harshness
 */
export const NEUMORPHIC_SHADOWS = {
  // Subtle inset shadow (depression)
  inset: "inset 2px 2px 5px rgba(0, 0, 0, 0.05), inset -2px -2px 5px rgba(255, 255, 255, 0.8)",

  // Subtle outset shadow (elevation)
  outset:
    "2px 2px 5px rgba(0, 0, 0, 0.05), -2px -2px 5px rgba(255, 255, 255, 0.8)",

  // Medium elevation
  medium: "5px 5px 10px rgba(0, 0, 0, 0.08), -5px -5px 10px rgba(255, 255, 255, 0.8)",

  // Strong elevation (for modals, popovers)
  strong: "10px 10px 20px rgba(0, 0, 0, 0.12), -10px -10px 20px rgba(255, 255, 255, 0.8)",

  // Hover effect (slight lift)
  hover: "3px 3px 8px rgba(0, 0, 0, 0.06), -3px -3px 8px rgba(255, 255, 255, 0.8)",

  // Pressed effect (inset)
  pressed: "inset 3px 3px 8px rgba(0, 0, 0, 0.06), inset -3px -3px 8px rgba(255, 255, 255, 0.8)",
};

/**
 * Neumorphic Border Radius
 * Smooth, rounded corners for modern look
 */
export const NEUMORPHIC_RADIUS = {
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "20px",
  "2xl": "24px",
  "3xl": "28px",
  full: "9999px",
};

/**
 * Neumorphic Transitions
 * Smooth animations
 */
export const NEUMORPHIC_TRANSITIONS = {
  fast: "150ms ease-in-out",
  normal: "250ms ease-in-out",
  slow: "350ms ease-in-out",
  slowest: "500ms ease-in-out",
};

/**
 * Neumorphic Spacing
 * Consistent spacing scale
 */
export const NEUMORPHIC_SPACING = {
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "20px",
  "2xl": "24px",
  "3xl": "32px",
  "4xl": "40px",
};

/**
 * Neumorphic Typography
 */
export const NEUMORPHIC_TYPOGRAPHY = {
  h1: {
    fontSize: "32px",
    fontWeight: 700,
    letterSpacing: "-0.5px",
  },
  h2: {
    fontSize: "28px",
    fontWeight: 700,
    letterSpacing: "-0.3px",
  },
  h3: {
    fontSize: "24px",
    fontWeight: 600,
    letterSpacing: "-0.2px",
  },
  h4: {
    fontSize: "20px",
    fontWeight: 600,
  },
  body: {
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.5",
  },
  small: {
    fontSize: "14px",
    fontWeight: 400,
    lineHeight: "1.4",
  },
  xs: {
    fontSize: "12px",
    fontWeight: 400,
    lineHeight: "1.3",
  },
};

/**
 * Color Palettes - Pre-made combinations
 */
export const PALETTES = {
  fishIt: {
    primary: "#A8D8EA", // Soft blue
    secondary: "#F2B9D8", // Soft pink
    accent: "#C1E4C3", // Soft green
  },
  robux: {
    primary: "#D4EFDF", // Soft mint
    secondary: "#E8DAEF", // Soft lavender
    accent: "#FFD89B", // Soft orange
  },
  premium: {
    primary: "#E0BBE4", // Lavender
    secondary: "#C9AEE0", // Soft purple
    accent: "#F5E6E8", // Soft cream
  },
};

/**
 * Gradient Combinations
 */
export function getGradient(type = "blue", direction = "135deg") {
  const gradients = {
    blue: `${direction}, #A8D8EA, #7FB3D5`,
    pink: `${direction}, #F2B9D8, #E695C0`,
    purple: `${direction}, #D4A5FF, #C477E3`,
    green: `${direction}, #C1E4C3, #98D99B`,
    orange: `${direction}, #FFD89B, #F5B041`,
    mixed: `${direction}, #A8D8EA, #F2B9D8, #C1E4C3`,
  };

  return `linear-gradient(${gradients[type] || gradients.blue})`;
}

/**
 * Helper function to get neumorphic button styles
 */
export function getNeuButtonStyles(variant = "primary", state = "normal") {
  const colors = {
    primary: NEUMORPHIC_COLORS.primary,
    secondary: NEUMORPHIC_COLORS.secondary,
    success: NEUMORPHIC_COLORS.success,
    danger: NEUMORPHIC_COLORS.danger,
  };

  const states = {
    normal: NEUMORPHIC_SHADOWS.outset,
    hover: NEUMORPHIC_SHADOWS.hover,
    pressed: NEUMORPHIC_SHADOWS.pressed,
    active: NEUMORPHIC_SHADOWS.inset,
  };

  return {
    backgroundColor: colors[variant] || colors.primary,
    boxShadow: states[state] || states.normal,
    transition: `all ${NEUMORPHIC_TRANSITIONS.normal}`,
  };
}

export default {
  NEUMORPHIC_COLORS,
  NEUMORPHIC_SHADOWS,
  NEUMORPHIC_RADIUS,
  NEUMORPHIC_TRANSITIONS,
  NEUMORPHIC_SPACING,
  NEUMORPHIC_TYPOGRAPHY,
  PALETTES,
  getGradient,
  getNeuButtonStyles,
};
