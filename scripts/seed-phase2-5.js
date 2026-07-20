#!/usr/bin/env node

/**
 * Phase 2.5 Seed Script
 * Seeds real Fish It products and Robux into Supabase
 * 
 * Usage: node scripts/seed-phase2-5.js
 */

import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Missing Supabase credentials in .env.local");
  console.error("Make sure .env.local has:");
  console.error("  NEXT_PUBLIC_SUPABASE_URL=your_url");
  console.error("  NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Fish It Products from Tankenuf screenshot
const FISH_IT_PRODUCTS = [
  {
    name: "Puffy Fishy",
    price: 75000,
    tag: "Fish It",
    sold: 1250,
    stock: "ready",
    featured: true,
    rarity: "rare",
    image_url: "/products/puffy-fishy.png",
    image_alt: "Puffy Fishy",
    inventory_quantity: 50,
    reorder_threshold: 10,
  },
  {
    name: "Boost Converter x1-x3",
    price: 85000,
    tag: "Fish It",
    sold: 890,
    stock: "ready",
    featured: false,
    rarity: "common",
    image_url: "/products/boost-converter-x1-x3.png",
    image_alt: "Boost Converter x1-x3",
    inventory_quantity: 45,
    reorder_threshold: 10,
  },
  {
    name: "Boost Converter x1-x3 Plus",
    price: 120000,
    tag: "Fish It",
    sold: 560,
    stock: "ready",
    featured: false,
    rarity: "uncommon",
    image_url: "/products/boost-converter-plus.png",
    image_alt: "Boost Converter x1-x3 Plus",
    inventory_quantity: 35,
    reorder_threshold: 10,
  },
  {
    name: "Sunshine Cello",
    price: 150000,
    tag: "Fish It",
    sold: 420,
    stock: "limited",
    featured: false,
    rarity: "rare",
    image_url: "/products/sunshine-cello.png",
    image_alt: "Sunshine Cello",
    inventory_quantity: 20,
    reorder_threshold: 10,
  },
  {
    name: "Red Panda",
    price: 95000,
    tag: "Fish It",
    sold: 650,
    stock: "ready",
    featured: false,
    rarity: "uncommon",
    image_url: "/products/red-panda.png",
    image_alt: "Red Panda",
    inventory_quantity: 40,
    reorder_threshold: 10,
  },
  {
    name: "Unicorn",
    price: 110000,
    tag: "Fish It",
    sold: 780,
    stock: "ready",
    featured: true,
    rarity: "epic",
    image_url: "/products/unicorn.png",
    image_alt: "Unicorn",
    inventory_quantity: 30,
    reorder_threshold: 10,
  },
  {
    name: "Kawaii Egg x1",
    price: 65000,
    tag: "Fish It",
    sold: 920,
    stock: "ready",
    featured: false,
    rarity: "common",
    image_url: "/products/kawaii-egg-1.png",
    image_alt: "Kawaii Egg x1",
    inventory_quantity: 60,
    reorder_threshold: 10,
  },
  {
    name: "Kawaii Egg x2",
    price: 125000,
    tag: "Fish It",
    sold: 580,
    stock: "ready",
    featured: false,
    rarity: "uncommon",
    image_url: "/products/kawaii-egg-2.png",
    image_alt: "Kawaii Egg x2",
    inventory_quantity: 35,
    reorder_threshold: 10,
  },
  {
    name: "Galaxy Compressor",
    price: 135000,
    tag: "Fish It",
    sold: 420,
    stock: "limited",
    featured: false,
    rarity: "epic",
    image_url: "/products/galaxy-compressor.png",
    image_alt: "Galaxy Compressor",
    inventory_quantity: 15,
    reorder_threshold: 10,
  },
  {
    name: "1x Spin",
    price: 25000,
    tag: "Fish It",
    sold: 2100,
    stock: "ready",
    featured: false,
    rarity: "common",
    image_url: "/products/1x-spin.png",
    image_alt: "1x Spin",
    inventory_quantity: 100,
    reorder_threshold: 10,
  },
  {
    name: "10x Spins",
    price: 200000,
    tag: "Fish It",
    sold: 1450,
    stock: "ready",
    featured: true,
    rarity: "uncommon",
    image_url: "/products/10x-spins.png",
    image_alt: "10x Spins",
    inventory_quantity: 50,
    reorder_threshold: 10,
  },
  {
    name: "25x Spins",
    price: 450000,
    tag: "Fish It",
    sold: 680,
    stock: "ready",
    featured: false,
    rarity: "rare",
    image_url: "/products/25x-spins.png",
    image_alt: "25x Spins",
    inventory_quantity: 25,
    reorder_threshold: 10,
  },
  {
    name: "VIP + Luck",
    price: 180000,
    tag: "Fish It",
    sold: 520,
    stock: "ready",
    featured: false,
    rarity: "rare",
    image_url: "/products/vip-luck.png",
    image_alt: "VIP + Luck",
    inventory_quantity: 28,
    reorder_threshold: 10,
  },
  {
    name: "Advanced Luck",
    price: 165000,
    tag: "Fish It",
    sold: 480,
    stock: "ready",
    featured: false,
    rarity: "rare",
    image_url: "/products/advanced-luck.png",
    image_alt: "Advanced Luck",
    inventory_quantity: 30,
    reorder_threshold: 10,
  },
  {
    name: "Ability Spins x10",
    price: 120000,
    tag: "Fish It",
    sold: 720,
    stock: "ready",
    featured: false,
    rarity: "uncommon",
    image_url: "/products/ability-spins-10.png",
    image_alt: "Ability Spins x10",
    inventory_quantity: 40,
    reorder_threshold: 10,
  },
  {
    name: "Ability Spins x50",
    price: 550000,
    tag: "Fish It",
    sold: 320,
    stock: "limited",
    featured: false,
    rarity: "epic",
    image_url: "/products/ability-spins-50.png",
    image_alt: "Ability Spins x50",
    inventory_quantity: 12,
    reorder_threshold: 10,
  },
  {
    name: "Extra Luck",
    price: 95000,
    tag: "Fish It",
    sold: 890,
    stock: "ready",
    featured: false,
    rarity: "uncommon",
    image_url: "/products/extra-luck.png",
    image_alt: "Extra Luck",
    inventory_quantity: 45,
    reorder_threshold: 10,
  },
  {
    name: "+ Mutations",
    price: 210000,
    tag: "Fish It",
    sold: 410,
    stock: "ready",
    featured: false,
    rarity: "rare",
    image_url: "/products/mutations.png",
    image_alt: "+ Mutations",
    inventory_quantity: 22,
    reorder_threshold: 10,
  },
  {
    name: "Double XP",
    price: 180000,
    tag: "Fish It",
    sold: 560,
    stock: "ready",
    featured: true,
    rarity: "rare",
    image_url: "/products/double-xp.png",
    image_alt: "Double XP",
    inventory_quantity: 32,
    reorder_threshold: 10,
  },
  {
    name: "Small Luck",
    price: 55000,
    tag: "Fish It",
    sold: 1050,
    stock: "ready",
    featured: false,
    rarity: "common",
    image_url: "/products/small-luck.png",
    image_alt: "Small Luck",
    inventory_quantity: 70,
    reorder_threshold: 10,
  },
  {
    name: "Sell Anywhere",
    price: 145000,
    tag: "Fish It",
    sold: 380,
    stock: "ready",
    featured: false,
    rarity: "uncommon",
    image_url: "/products/sell-anywhere.png",
    image_alt: "Sell Anywhere",
    inventory_quantity: 25,
    reorder_threshold: 10,
  },
  {
    name: "Dragon Bundle",
    price: 280000,
    tag: "Fish It",
    sold: 290,
    stock: "limited",
    featured: false,
    rarity: "epic",
    image_url: "/products/dragon-bundle.png",
    image_alt: "Dragon Bundle",
    inventory_quantity: 10,
    reorder_threshold: 10,
  },
  {
    name: "Arctic Egg x1",
    price: 85000,
    tag: "Fish It",
    sold: 750,
    stock: "ready",
    featured: false,
    rarity: "uncommon",
    image_url: "/products/arctic-egg-1.png",
    image_alt: "Arctic Egg x1",
    inventory_quantity: 45,
    reorder_threshold: 10,
  },
  {
    name: "Arctic Egg x2",
    price: 160000,
    tag: "Fish It",
    sold: 520,
    stock: "ready",
    featured: false,
    rarity: "rare",
    image_url: "/products/arctic-egg-2.png",
    image_alt: "Arctic Egg x2",
    inventory_quantity: 28,
    reorder_threshold: 10,
  },
  {
    name: "Arctic Egg x3",
    price: 230000,
    tag: "Fish It",
    sold: 380,
    stock: "ready",
    featured: false,
    rarity: "epic",
    image_url: "/products/arctic-egg-3.png",
    image_alt: "Arctic Egg x3",
    inventory_quantity: 18,
    reorder_threshold: 10,
  },
  {
    name: "Arctic Egg x4",
    price: 290000,
    tag: "Fish It",
    sold: 220,
    stock: "limited",
    featured: false,
    rarity: "legendary",
    image_url: "/products/arctic-egg-4.png",
    image_alt: "Arctic Egg x4",
    inventory_quantity: 8,
    reorder_threshold: 10,
  },
  {
    name: "MEGA Yacht",
    price: 320000,
    tag: "Fish It",
    sold: 180,
    stock: "limited",
    featured: false,
    rarity: "legendary",
    image_url: "/products/mega-yacht.png",
    image_alt: "MEGA Yacht",
    inventory_quantity: 6,
    reorder_threshold: 10,
  },
  {
    name: "Blossom Compressor",
    price: 140000,
    tag: "Fish It",
    sold: 420,
    stock: "ready",
    featured: false,
    rarity: "rare",
    image_url: "/products/blossom-compressor.png",
    image_alt: "Blossom Compressor",
    inventory_quantity: 24,
    reorder_threshold: 10,
  },
  {
    name: "Cosmic Penguin",
    price: 105000,
    tag: "Fish It",
    sold: 610,
    stock: "ready",
    featured: true,
    rarity: "uncommon",
    image_url: "/products/cosmic-penguin.png",
    image_alt: "Cosmic Penguin",
    inventory_quantity: 38,
    reorder_threshold: 10,
  },
  {
    name: "Cosmic Penguin x2",
    price: 200000,
    tag: "Fish It",
    sold: 380,
    stock: "ready",
    featured: false,
    rarity: "rare",
    image_url: "/products/cosmic-penguin-2.png",
    image_alt: "Cosmic Penguin x2",
    inventory_quantity: 20,
    reorder_threshold: 10,
  },
  {
    name: "Cosmic Penguin x3",
    price: 290000,
    tag: "Fish It",
    sold: 210,
    stock: "limited",
    featured: false,
    rarity: "epic",
    image_url: "/products/cosmic-penguin-3.png",
    image_alt: "Cosmic Penguin x3",
    inventory_quantity: 12,
    reorder_threshold: 10,
  },
  {
    name: "Aero Egg x1",
    price: 95000,
    tag: "Fish It",
    sold: 680,
    stock: "ready",
    featured: false,
    rarity: "uncommon",
    image_url: "/products/aero-egg-1.png",
    image_alt: "Aero Egg x1",
    inventory_quantity: 42,
    reorder_threshold: 10,
  },
  {
    name: "Aero Egg x2",
    price: 175000,
    tag: "Fish It",
    sold: 460,
    stock: "ready",
    featured: false,
    rarity: "rare",
    image_url: "/products/aero-egg-2.png",
    image_alt: "Aero Egg x2",
    inventory_quantity: 25,
    reorder_threshold: 10,
  },
];

// Robux Products
const ROBUX_PRODUCTS = [
  {
    name: "50 Robux",
    price: 99000,
    tag: "Top Up",
    sold: 2850,
    stock: "ready",
    featured: false,
    rarity: "common",
    image_url: "/products/50-robux.png",
    image_alt: "50 Robux",
    inventory_quantity: 200,
    reorder_threshold: 50,
  },
  {
    name: "100 Robux",
    price: 199000,
    tag: "Top Up",
    sold: 1920,
    stock: "ready",
    featured: true,
    rarity: "common",
    image_url: "/products/100-robux.png",
    image_alt: "100 Robux",
    inventory_quantity: 150,
    reorder_threshold: 50,
  },
  {
    name: "200 Robux",
    price: 349000,
    tag: "Top Up",
    sold: 1240,
    stock: "ready",
    featured: false,
    rarity: "uncommon",
    image_url: "/products/200-robux.png",
    image_alt: "200 Robux",
    inventory_quantity: 100,
    reorder_threshold: 50,
  },
  {
    name: "500 Robux",
    price: 799000,
    tag: "Top Up",
    sold: 680,
    stock: "ready",
    featured: true,
    rarity: "uncommon",
    image_url: "/products/500-robux.png",
    image_alt: "500 Robux",
    inventory_quantity: 50,
    reorder_threshold: 50,
  },
  {
    name: "1000 Robux",
    price: 1499000,
    tag: "Top Up",
    sold: 420,
    stock: "ready",
    featured: false,
    rarity: "rare",
    image_url: "/products/1000-robux.png",
    image_alt: "1000 Robux",
    inventory_quantity: 30,
    reorder_threshold: 50,
  },
];

async function seedProducts() {
  console.log("\n🌱 Starting Phase 2.5 database seed...\n");

  try {
    // Get category IDs
    console.log("📍 Fetching category IDs...");
    const { data: categories, error: catError } = await supabase
      .from("categories")
      .select("id, name");

    if (catError) throw catError;

    const fishItCat = categories.find((c) => c.name === "Fish It")?.id;
    const robuxCat = categories.find((c) => c.name === "Top Up" || c.name === "Robux")?.id;

    if (!fishItCat || !robuxCat) {
      console.error("❌ Categories not found. Run migration first.");
      console.error("Available categories:", categories);
      console.error("\nTo fix:");
      console.error("1. Buka Supabase Dashboard → SQL Editor");
      console.error("2. Copy-paste supabase/migration-phase2-5-images.sql");
      console.error("3. Run migration");
      process.exit(1);
    }

    console.log(`✅ Found categories: Fish It (${fishItCat}), Robux (${robuxCat})\n`);

    // Delete existing products (for clean slate)
    console.log("🗑️  Clearing existing products...");
    await supabase.from("products").delete().neq("id", 0);

    // Insert Fish It products
    console.log("📦 Inserting 34 Fish It products...");
    const fishItWithCategory = FISH_IT_PRODUCTS.map((p) => ({
      name: p.name,
      price: p.price,
      tag: p.tag,
      sold: p.sold,
      stock: p.stock,
      featured: p.featured,
      category_id: fishItCat,
      glyph: "fishit",
    }));

    const { error: fishError, data: fishData } = await supabase
      .from("products")
      .insert(fishItWithCategory)
      .select();

    if (fishError) {
      console.error("❌ Error inserting Fish It products:", fishError.message);
      throw fishError;
    }
    console.log(`✅ Inserted ${fishData?.length || fishItWithCategory.length} Fish It products\n`);

    // Insert Robux products
    console.log("💎 Inserting 5 Robux products...");
    const robuxWithCategory = ROBUX_PRODUCTS.map((p) => ({
      name: p.name,
      price: p.price,
      tag: p.tag,
      sold: p.sold,
      stock: p.stock,
      featured: p.featured,
      category_id: robuxCat,
      glyph: "robux",
    }));

    const { error: robuxError, data: robuxData } = await supabase
      .from("products")
      .insert(robuxWithCategory)
      .select();

    if (robuxError) {
      console.error("❌ Error inserting Robux products:", robuxError.message);
      throw robuxError;
    }
    console.log(`✅ Inserted ${robuxData?.length || robuxWithCategory.length} Robux products\n`);

    console.log("✅ Phase 2.5 seed completed successfully!");
    console.log(`📊 Total products: ${(fishData?.length || 0) + (robuxData?.length || 0)}`);
    console.log("🎉 Ready for Phase 2.5 deployment!\n");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error.message);
    console.error("\n📍 Troubleshooting:");
    console.error("1. Check if migration has been run in Supabase");
    console.error("2. Verify .env.local has correct credentials");
    console.error("3. Check Supabase RLS policies are not blocking inserts");
    process.exit(1);
  }
}

seedProducts();
