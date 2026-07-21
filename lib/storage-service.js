/**
 * Storage service — helpers for Supabase Storage (products & headers buckets).
 */

import { supabase } from "./supabase";

/**
 * Upload a single file to a bucket and return its public URL.
 * @param {Object} args
 * @param {File}   args.file        - File from input
 * @param {String} args.bucket      - 'products' | 'headers'
 * @param {String} args.folder      - optional subfolder (e.g. 'products/puffy-fishy')
 * @returns {Promise<{url: string, path: string}>}
 */
export async function uploadImage({ file, bucket = "products", folder = "" }) {
  if (!file) throw new Error("File tidak valid.");

  const allowed = ["image/png", "image/jpeg", "image/webp"];
  if (!allowed.includes(file.type)) {
    throw new Error(`Format ${file.type} tidak didukung. Gunakan PNG, JPG, atau WebP.`);
  }

  // 5 MB default limit
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    const sizeMB = (file.size / 1024 / 1024).toFixed(2);
    throw new Error(`File terlalu besar (${sizeMB} MB). Maksimal 5 MB.`);
  }

  // Build a unique, filesystem-safe path
  const ext = (file.name.split(".").pop() || "png").toLowerCase();
  const cleanBase = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .slice(0, 40);
  const filename = `${cleanBase}-${Date.now()}.${ext}`;
  const fullPath = folder ? `${folder}/${filename}` : filename;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(fullPath, file, { cacheControl: "3600", upsert: false });

  if (error) {
    // Translate the most common messages
    if (/duplicate/i.test(error.message) || /already exists/i.test(error.message)) {
      throw new Error("File dengan nama yang sama sudah ada. Coba rename lalu upload lagi.");
    }
    if (/Bucket not found/i.test(error.message)) {
      throw new Error(
        "Bucket storage belum dibuat. Jalankan migration-create-storage-buckets.sql di Supabase SQL Editor."
      );
    }
    throw new Error(error.message);
  }

  const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(fullPath);
  return { url: publicData.publicUrl, path: fullPath };
}

/**
 * Validate that a URL is likely a valid image URL.
 * Only checks extension and protocol — actual fetch happens at <img> render time.
 */
export function isValidImageUrl(url) {
  if (!url || typeof url !== "string") return false;
  try {
    const u = new URL(url.trim());
    if (!/^https?:$/.test(u.protocol)) return false;
    // Either ends with image extension OR is a Supabase storage URL (no extension required)
    if (u.hostname.endsWith(".supabase.co") && u.pathname.includes("/storage/")) return true;
    return /\.(png|jpe?g|webp|gif|svg|avif)(\?.*)?$/i.test(u.pathname);
  } catch {
    return false;
  }
}
