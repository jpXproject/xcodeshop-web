import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function verifySeed() {
  console.log("\n📊 Verifying seeded data...\n");

  try {
    // Get all products
    const { data: allProducts, error: err1 } = await supabase
      .from("products")
      .select("*");

    if (err1) throw err1;

    console.log(`✅ Total products in database: ${allProducts.length}\n`);

    // Get Fish It products
    const fishIt = allProducts.filter((p) => p.tag === "Fish It");
    console.log(`🐟 Fish It products: ${fishIt.length}`);
    if (fishIt.length > 0) {
      console.log("   Sample:", fishIt[0].name, `- Rp${fishIt[0].price}`);
    }

    // Get Top Up/Robux products
    const topUp = allProducts.filter((p) => p.tag === "Top Up");
    console.log(`💎 Top Up/Robux products: ${topUp.length}`);
    if (topUp.length > 0) {
      console.log("   Sample:", topUp[0].name, `- Rp${topUp[0].price}`);
    }

    // Count by stock status
    const stockCounts = {};
    allProducts.forEach((p) => {
      stockCounts[p.stock] = (stockCounts[p.stock] || 0) + 1;
    });

    console.log("\n📦 Stock status distribution:");
    Object.entries(stockCounts).forEach(([status, count]) => {
      console.log(`   ${status}: ${count}`);
    });

    // Featured products
    const featured = allProducts.filter((p) => p.featured);
    console.log(`\n⭐ Featured products: ${featured.length}`);

    console.log("\n✅ Data verification complete!\n");
    process.exit(0);
  } catch (error) {
    console.error("❌ Verification error:", error.message);
    process.exit(1);
  }
}

verifySeed();
