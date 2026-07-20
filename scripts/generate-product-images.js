#!/usr/bin/env node

/**
 * Generate placeholder product images with gradients and text
 * This creates beautiful placeholder images for all products
 * Later these can be replaced with real screenshots from Tankenuf
 */

import sharp from "sharp";
import fs from "fs";
import path from "path";

const PRODUCTS_DIR = path.join(process.cwd(), "public/products");

// Ensure directory exists
if (!fs.existsSync(PRODUCTS_DIR)) {
  fs.mkdirSync(PRODUCTS_DIR, { recursive: true });
}

// Fish It Product Colors (Pastel + Neumorphic)
const FISH_IT_PRODUCTS = [
  { name: "Puffy Fishy", color: "#90EE90", accentColor: "#98FB98" }, // Light Green
  { name: "Boost Converter x1-x3", color: "#FFB6C1", accentColor: "#FFC0CB" }, // Light Pink
  { name: "Boost Converter x1-x3 Plus", color: "#DDA0DD", accentColor: "#EE82EE" }, // Plum
  { name: "Sunshine Cello", color: "#FFFFE0", accentColor: "#FFFACD" }, // Light Yellow
  { name: "Red Panda", color: "#FFB366", accentColor: "#FFCC99" }, // Peach
  { name: "Unicorn", color: "#DDA0DD", accentColor: "#DA70D6" }, // Orchid
  { name: "Kawaii Egg x1", color: "#87CEEB", accentColor: "#B0E0E6" }, // Sky Blue
  { name: "Kawaii Egg x2", color: "#87CEEB", accentColor: "#B0E0E6" }, // Sky Blue
  { name: "Galaxy Compressor", color: "#9370DB", accentColor: "#BA55D3" }, // Purple
  { name: "1x Spin", color: "#FFD700", accentColor: "#FFEC8B" }, // Gold
  { name: "10x Spins", color: "#FFD700", accentColor: "#FFEC8B" }, // Gold
  { name: "25x Spins", color: "#FFD700", accentColor: "#FFEC8B" }, // Gold
  { name: "VIP + Luck", color: "#FF69B4", accentColor: "#FFB6C1" }, // Hot Pink
  { name: "Advanced Luck", color: "#FF69B4", accentColor: "#FFB6C1" }, // Hot Pink
  { name: "Ability Spins x10", color: "#87CEEB", accentColor: "#ADD8E6" }, // Light Blue
  { name: "Ability Spins x50", color: "#87CEEB", accentColor: "#ADD8E6" }, // Light Blue
  { name: "Extra Luck", color: "#FF69B4", accentColor: "#FFB6C1" }, // Hot Pink
  { name: "+ Mutations", color: "#90EE90", accentColor: "#98FB98" }, // Light Green
  { name: "Double XP", color: "#9370DB", accentColor: "#BA55D3" }, // Purple
  { name: "Small Luck", color: "#FF69B4", accentColor: "#FFB6C1" }, // Hot Pink
  { name: "Sell Anywhere", color: "#87CEEB", accentColor: "#B0E0E6" }, // Sky Blue
  { name: "Dragon Bundle", color: "#FF6347", accentColor: "#FF7F50" }, // Tomato/Coral
  { name: "Arctic Egg x1", color: "#B0E0E6", accentColor: "#ADD8E6" }, // Powder Blue
  { name: "Arctic Egg x2", color: "#B0E0E6", accentColor: "#ADD8E6" }, // Powder Blue
  { name: "Arctic Egg x3", color: "#B0E0E6", accentColor: "#ADD8E6" }, // Powder Blue
  { name: "Arctic Egg x4", color: "#B0E0E6", accentColor: "#ADD8E6" }, // Powder Blue
  { name: "MEGA Yacht", color: "#FFD700", accentColor: "#FFEC8B" }, // Gold
  { name: "Blossom Compressor", color: "#FFB6C1", accentColor: "#FFC0CB" }, // Light Pink
  { name: "Cosmic Penguin", color: "#9370DB", accentColor: "#BA55D3" }, // Purple
  { name: "Cosmic Penguin x2", color: "#9370DB", accentColor: "#BA55D3" }, // Purple
  { name: "Cosmic Penguin x3", color: "#9370DB", accentColor: "#BA55D3" }, // Purple
  { name: "Aero Egg x1", color: "#FFE4B5", accentColor: "#FFDEAD" }, // Moccasin
  { name: "Aero Egg x2", color: "#FFE4B5", accentColor: "#FFDEAD" }, // Moccasin
];

// Robux Colors
const ROBUX_PRODUCTS = [
  { name: "50 Robux", color: "#E0BBE4", accentColor: "#D4A5FF" }, // Lavender
  { name: "100 Robux", color: "#E0BBE4", accentColor: "#D4A5FF" }, // Lavender
  { name: "200 Robux", color: "#E0BBE4", accentColor: "#D4A5FF" }, // Lavender
  { name: "500 Robux", color: "#E0BBE4", accentColor: "#D4A5FF" }, // Lavender
  { name: "1000 Robux", color: "#E0BBE4", accentColor: "#D4A5FF" }, // Lavender
];

const ALL_PRODUCTS = [...FISH_IT_PRODUCTS, ...ROBUX_PRODUCTS];

/**
 * Generate SVG image with gradient and text
 */
function generateSVG(productName, color, accentColor) {
  const width = 400;
  const height = 400;
  const gradient = `
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
        <stop offset="100%" style="stop-color:${accentColor};stop-opacity:1" />
      </linearGradient>
    </defs>
  `;

  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      ${gradient}
      <!-- Background with gradient -->
      <rect width="${width}" height="${height}" fill="url(#grad)" rx="20"/>
      
      <!-- Shadow effect (neumorphic) -->
      <rect width="${width}" height="${height}" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2" rx="20"/>
      
      <!-- Product name text -->
      <text 
        x="${width / 2}" 
        y="${height / 2 + 20}" 
        font-size="36" 
        font-weight="bold"
        text-anchor="middle"
        fill="rgba(255,255,255,0.9)"
        font-family="Arial, sans-serif"
      >
        ${productName}
      </text>
      
      <!-- Icon circle -->
      <circle 
        cx="${width / 2}" 
        cy="${height / 2 - 80}" 
        r="40"
        fill="rgba(255,255,255,0.2)"
        stroke="rgba(255,255,255,0.4)"
        stroke-width="2"
      />
      <text 
        x="${width / 2}" 
        y="${height / 2 - 70}" 
        font-size="60" 
        text-anchor="middle"
        fill="rgba(255,255,255,0.6)"
      >
        🎁
      </text>
    </svg>
  `;

  return svg;
}

/**
 * Generate all product images
 */
async function generateImages() {
  console.log("\n🎨 Generating product placeholder images...\n");

  try {
    for (const product of ALL_PRODUCTS) {
      const filename = product.name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");

      const filepath = path.join(PRODUCTS_DIR, `${filename}.png`);

      // Generate SVG
      const svg = generateSVG(product.name, product.color, product.accentColor);

      // Convert SVG to PNG using sharp
      await sharp(Buffer.from(svg))
        .png()
        .toFile(filepath);

      console.log(`✅ Generated: ${filename}.png`);
    }

    console.log(`\n✅ All ${ALL_PRODUCTS.length} product images generated!`);
    console.log(`📁 Location: ${PRODUCTS_DIR}\n`);
    console.log("💡 Tip: These are placeholders. Replace with real screenshots from Tankenuf.\n");
  } catch (error) {
    console.error("❌ Error generating images:", error.message);
    process.exit(1);
  }
}

generateImages();
