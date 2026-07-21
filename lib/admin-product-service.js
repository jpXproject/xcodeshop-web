/**
 * Admin product service — CRUD operations for the admin Products panel.
 * Follows the same pattern as lib/inventory-service.js.
 */

import { supabase } from "./supabase";

/**
 * Fetch all products from Supabase, joined with category name.
 * Ordered: featured first, then best-selling.
 */
export async function fetchProducts() {
  try {
    const { data, error } = await supabase
      .from("products")
      .select(
        "id, name, tag, category_id, price, sold, stock, featured, is_active, glyph, image_url, rarity, rating, review_count, inventory_quantity, reorder_threshold, created_at, updated_at, categories(name, slug)"
      )
      .order("featured", { ascending: false })
      .order("sold", { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("Error fetching products:", err);
    throw new Error("Gagal memuat daftar produk dari database.");
  }
}

/**
 * Fetch all categories for the category dropdown.
 */
export async function fetchCategories() {
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("id, name, slug")
      .order("id", { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("Error fetching categories:", err);
    throw new Error("Gagal memuat daftar kategori.");
  }
}

/**
 * Create a new product.
 * @param {Object} payload - { name, category_id, price, stock, featured, is_active, image_url?, tag? }
 */
export async function createProduct(payload) {
  try {
    const { data, error } = await supabase
      .from("products")
      .insert([
        {
          name: payload.name,
          category_id: payload.category_id || null,
          tag: payload.tag || null,
          price: Number(payload.price) || 0,
          stock: payload.stock || "ready",
          featured: !!payload.featured,
          is_active: payload.is_active !== false,
          glyph: payload.glyph || "📦",
          image_url: payload.image_url || null,
          sold: 0,
          inventory_quantity: payload.inventory_quantity || 0,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error("Error creating product:", err);
    throw new Error(err.message || "Gagal menambahkan produk baru.");
  }
}

/**
 * Update an existing product.
 * @param {Number} id - Product ID
 * @param {Object} payload - Partial product data
 */
export async function updateProduct(id, payload) {
  try {
    const update = { ...payload, updated_at: new Date().toISOString() };
    if ("price" in update) update.price = Number(update.price) || 0;

    const { data, error } = await supabase
      .from("products")
      .update(update)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error("Error updating product:", err);
    throw new Error(err.message || "Gagal memperbarui produk.");
  }
}

/**
 * Toggle product is_active flag.
 */
export async function toggleProductActive(id, currentActive) {
  return updateProduct(id, { is_active: !currentActive });
}

/**
 * Delete a product by ID.
 */
export async function deleteProduct(id) {
  try {
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error("Error deleting product:", err);
    throw new Error(err.message || "Gagal menghapus produk.");
  }
}
