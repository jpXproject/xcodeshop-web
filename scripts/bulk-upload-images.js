/**
 * Bulk Upload Images Script
 * 
 * Cara pakai:
 * 1. Prepare folder dengan images
 * 2. Jalankan: node scripts/bulk-upload-images.js --folder ./images --bucket products
 * 
 * Environment:
 * - Butuh .env.local dengan NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY
 */

const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

// Parse arguments
const args = process.argv.slice(2);
let imageFolder = './images';
let bucket = 'products';

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--folder') imageFolder = args[i + 1];
  if (args[i] === '--bucket') bucket = args[i + 1];
}

// Validate Supabase config
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('❌ Error: Missing Supabase credentials in .env.local');
  console.error('   Add: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Supported formats
const SUPPORTED_FORMATS = ['.png', '.jpg', '.jpeg', '.webp'];

async function uploadImages() {
  try {
    // Check folder exists
    if (!fs.existsSync(imageFolder)) {
      console.error(`❌ Folder tidak ditemukan: ${imageFolder}`);
      process.exit(1);
    }

    // Read all files
    const files = fs.readdirSync(imageFolder);
    const imageFiles = files.filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return SUPPORTED_FORMATS.includes(ext);
    });

    if (imageFiles.length === 0) {
      console.log(`⚠️  Tidak ada gambar di folder: ${imageFolder}`);
      console.log(`    Format yang didukung: ${SUPPORTED_FORMATS.join(', ')}`);
      process.exit(0);
    }

    console.log(`\n📤 Starting bulk upload...`);
    console.log(`📁 Folder: ${imageFolder}`);
    console.log(`🪣 Bucket: ${bucket}`);
    console.log(`📊 Total files: ${imageFiles.length}`);
    console.log(`\n${'─'.repeat(60)}\n`);

    let successCount = 0;
    let failCount = 0;
    const results = [];

    // Upload each file
    for (let i = 0; i < imageFiles.length; i++) {
      const fileName = imageFiles[i];
      const filePath = path.join(imageFolder, fileName);
      const fileSize = fs.statSync(filePath).size;

      process.stdout.write(`[${i + 1}/${imageFiles.length}] Uploading: ${fileName}... `);

      try {
        // Read file
        const fileData = fs.readFileSync(filePath);

        // Generate unique filename
        const timestamp = Date.now();
        const ext = path.extname(fileName);
        const uploadFileName = `${timestamp}-${fileName}`;

        // Upload to Supabase
        const { data, error } = await supabase.storage
          .from(bucket)
          .upload(uploadFileName, fileData, {
            cacheControl: '3600',
            upsert: false,
          });

        if (error) throw error;

        // Get public URL
        const { data: publicData } = supabase.storage
          .from(bucket)
          .getPublicUrl(uploadFileName);

        const publicUrl = publicData.publicUrl;

        console.log(`✅ Done (${(fileSize / 1024).toFixed(2)} KB)`);

        results.push({
          status: 'success',
          originalName: fileName,
          uploadedName: uploadFileName,
          url: publicUrl,
          size: fileSize,
        });

        successCount++;
      } catch (err) {
        console.log(`❌ Failed: ${err.message}`);

        results.push({
          status: 'error',
          originalName: fileName,
          error: err.message,
        });

        failCount++;
      }

      // Small delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    // Summary
    console.log(`\n${'─'.repeat(60)}\n`);
    console.log(`📊 Upload Summary:`);
    console.log(`   ✅ Success: ${successCount}`);
    console.log(`   ❌ Failed: ${failCount}`);
    console.log(`   📊 Total: ${imageFiles.length}`);

    // Save results to file
    const resultsFile = 'upload-results.json';
    fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2));
    console.log(`\n💾 Results saved to: ${resultsFile}`);

    // Print URLs
    if (successCount > 0) {
      console.log(`\n📋 Uploaded URLs:\n`);
      results
        .filter((r) => r.status === 'success')
        .forEach((r) => {
          console.log(`   ${r.originalName}`);
          console.log(`   → ${r.url}`);
          console.log();
        });

      console.log(`\n💡 Copy URLs atas dan gunakan di database:\n`);
      console.log(`   UPDATE products SET image_url = '[URL]' WHERE name = '[Product Name]';\n`);
    }

    if (failCount > 0) {
      console.log(`\n⚠️  Failed uploads:\n`);
      results
        .filter((r) => r.status === 'error')
        .forEach((r) => {
          console.log(`   ❌ ${r.originalName}: ${r.error}`);
        });
    }
  } catch (err) {
    console.error('❌ Fatal error:', err.message);
    process.exit(1);
  }
}

// Run
uploadImages();
