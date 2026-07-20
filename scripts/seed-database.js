#!/usr/bin/env node

/**
 * Seed Script untuk XCodeShop Database
 * Usage: node scripts/seed-database.js
 * 
 * Perhatian: Pastikan .env.local sudah ada dengan SUPABASE credentials
 */

require("dotenv").config({ path: ".env.local" });
const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Error: Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Data yang akan di-seed
const CATEGORIES = [
  { name: "Semua", slug: "semua" },
  { name: "Fish It", slug: "fishit" },
  { name: "Top Up", slug: "topup" },
  { name: "Populer", slug: "populer" },
  { name: "Promo", slug: "promo" },
];

const PRODUCTS = [
  { name: "Ability Spin x1", tag: "Fish It", cat: "fishit", price: 5000, sold: 812, stock: "ready", featured: false, glyph: "spin" },
  { name: "Ability Spin x10", tag: "Fish It", cat: "fishit", price: 42000, sold: 654, stock: "ready", featured: true, glyph: "spin" },
  { name: "Ability Spin x25", tag: "Fish It", cat: "fishit", price: 98000, sold: 301, stock: "ready", featured: false, glyph: "spin" },
  { name: "Boost Peruntungan x8 — 6 Jam", tag: "Fish It", cat: "fishit", price: 39000, sold: 120, stock: "ready", featured: false, glyph: "luck" },
  { name: "Boost Peruntungan x8 — 24 Jam", tag: "Fish It", cat: "fishit", price: 89000, sold: 245, stock: "ready", featured: true, glyph: "luck" },
  { name: "Boost Peruntungan x8 — 7 Hari", tag: "Fish It", cat: "fishit", price: 289000, sold: 58, stock: "limited", featured: false, glyph: "luck" },
  { name: "Mutation Charm", tag: "Fish It", cat: "fishit", price: 26500, sold: 190, stock: "ready", featured: false, glyph: "charm" },
  { name: "Peti Telur Langka", tag: "Fish It", cat: "fishit", price: 46000, sold: 88, stock: "ready", featured: false, glyph: "egg" },
  { name: "Pass Server Mewah — 1 Hari", tag: "Fish It", cat: "fishit", price: 10500, sold: 64, stock: "ready", featured: false, glyph: "pass" },
  { name: "Pancing Legendaris", tag: "Fish It", cat: "fishit", price: 33500, sold: 0, stock: "habis", featured: false, glyph: "rod" },
  { name: "Top Up Robux 100", tag: "Top Up", cat: "topup", price: 15500, sold: 430, stock: "ready", featured: false, glyph: "robux" },
  { name: "Top Up Robux 400", tag: "Top Up", cat: "topup", price: 58000, sold: 512, stock: "ready", featured: true, glyph: "robux" },
];

async function seedDatabase() {
  try {
    console.log("🌱 Starting database seed...\n");

    // Step 1: Seed Categories (using upsert to avoid duplicates)
    console.log("📍 Inserting categories...");
    const { data: categories, error: categoryError } = await supabase
      .from("categories")
      .upsert(CATEGORIES, { onConflict: "slug" }) // Use slug as unique key
      .select();

    if (categoryError) throw categoryError;
    console.log(`✅ Inserted ${categories.length} categories\n`);

    // Create a map of slug -> id for easy lookup
    const categoryMap = {};
    categories.forEach((cat) => {
      categoryMap[cat.slug] = cat.id;
    });

    // Step 2: Seed Products
    console.log("📦 Inserting products...");
    const productsToInsert = PRODUCTS.map((p) => ({
      name: p.name,
      tag: p.tag,
      category_id: categoryMap[p.cat],
      price: p.price,
      sold: p.sold,
      stock: p.stock,
      featured: p.featured,
      glyph: p.glyph,
    }));

    const { data: products, error: productError } = await supabase
      .from("products")
      .insert(productsToInsert) // Changed from UPSERT to INSERT
      .select();

    if (productError) throw productError;
    console.log(`✅ Inserted ${products.length} products\n`);

    // Step 3: Verify data
    console.log("🔍 Verifying data...");
    const { data: allProducts } = await supabase.from("products").select("*");
    console.log(`✅ Total products in database: ${allProducts.length}`);

    const { data: allCategories } = await supabase.from("categories").select("*");
    console.log(`✅ Total categories in database: ${allCategories.length}\n`);

    console.log("🎉 Database seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error during seeding:", error.message);
    process.exit(1);
  }
}

seedDatabase();
