import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// Image URL mapping
const IMAGE_URLS = {
  "Puffy Fishy": "/products/puffy-fishy.png",
  "Boost Converter x1-x3": "/products/boost-converter-x1-x3.png",
  "Boost Converter x1-x3 Plus": "/products/boost-converter-x1-x3-plus.png",
  "Sunshine Cello": "/products/sunshine-cello.png",
  "Red Panda": "/products/red-panda.png",
  "Unicorn": "/products/unicorn.png",
  "Kawaii Egg x1": "/products/kawaii-egg-x1.png",
  "Kawaii Egg x2": "/products/kawaii-egg-x2.png",
  "Galaxy Compressor": "/products/galaxy-compressor.png",
  "1x Spin": "/products/1x-spin.png",
  "10x Spins": "/products/10x-spins.png",
  "25x Spins": "/products/25x-spins.png",
  "VIP + Luck": "/products/vip--luck.png",
  "Advanced Luck": "/products/advanced-luck.png",
  "Ability Spins x10": "/products/ability-spins-x10.png",
  "Ability Spins x50": "/products/ability-spins-x50.png",
  "Extra Luck": "/products/extra-luck.png",
  "+ Mutations": "/products/-mutations.png",
  "Double XP": "/products/double-xp.png",
  "Small Luck": "/products/small-luck.png",
  "Sell Anywhere": "/products/sell-anywhere.png",
  "Dragon Bundle": "/products/dragon-bundle.png",
  "Arctic Egg x1": "/products/arctic-egg-x1.png",
  "Arctic Egg x2": "/products/arctic-egg-x2.png",
  "Arctic Egg x3": "/products/arctic-egg-x3.png",
  "Arctic Egg x4": "/products/arctic-egg-x4.png",
  "MEGA Yacht": "/products/mega-yacht.png",
  "Blossom Compressor": "/products/blossom-compressor.png",
  "Cosmic Penguin": "/products/cosmic-penguin.png",
  "Cosmic Penguin x2": "/products/cosmic-penguin-x2.png",
  "Cosmic Penguin x3": "/products/cosmic-penguin-x3.png",
  "Aero Egg x1": "/products/aero-egg-x1.png",
  "Aero Egg x2": "/products/aero-egg-x2.png",
  "50 Robux": "/products/50-robux.png",
  "100 Robux": "/products/100-robux.png",
  "200 Robux": "/products/200-robux.png",
  "500 Robux": "/products/500-robux.png",
  "1000 Robux": "/products/1000-robux.png",
};

async function updateImages() {
  console.log("\n🖼️  Updating product image URLs...\n");

  try {
    let updated = 0;
    let failed = 0;

    for (const [productName, imageUrl] of Object.entries(IMAGE_URLS)) {
      const { error } = await supabase
        .from("products")
        .update({ image_url: imageUrl, image_alt: productName })
        .eq("name", productName);

      if (error) {
        console.log(`❌ ${productName}: ${error.message}`);
        failed++;
      } else {
        console.log(`✅ ${productName}`);
        updated++;
      }
    }

    console.log(`\n📊 Updated: ${updated} products`);
    console.log(`❌ Failed: ${failed} products`);

    if (updated > 0) {
      console.log("\n✅ Image URLs updated successfully!");
      console.log("💡 Refresh browser to see images: Ctrl+Shift+R");
    }

    process.exit(failed > 0 ? 1 : 0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

updateImages();
