/**
 * Admin categories service — CRUD on the `categories` table.
 */

import { supabase } from "./supabase";

export async function fetchCategoriesAdmin() {
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("id, name, slug, created_at, updated_at")
      .order("id", { ascending: true });
    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("Error fetching categories:", err);
    throw new Error("Gagal memuat daftar kategori.");
  }
}

export async function createCategory({ name, slug }) {
  try {
    const finalSlug = (slug || "").trim() || name.toLowerCase().replace(/\s+/g, "-");
    const { data, error } = await supabase
      .from("categories")
      .insert([{ name: name.trim(), slug: finalSlug }])
      .select()
      .single();
    if (error) throw error;
    return data;
  } catch (err) {
    console.error("Error creating category:", err);
    throw new Error(err.message || "Gagal menambahkan kategori.");
  }
}

export async function updateCategory(id, { name, slug }) {
  try {
    const { data, error } = await supabase
      .from("categories")
      .update({ name: name.trim(), slug: (slug || "").trim(), updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  } catch (err) {
    console.error("Error updating category:", err);
    throw new Error(err.message || "Gagal memperbarui kategori.");
  }
}

export async function deleteCategory(id) {
  try {
    const { error } = await supabase.from("categories").delete().eq("id", id);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error("Error deleting category:", err);
    throw new Error(err.message || "Gagal menghapus kategori. Pastikan tidak ada produk yang menggunakan kategori ini.");
  }
}

/**
 * Count products per category — runs after fetching categories.
 * @param {Array} categoryIds
 * @returns {Promise<Map<id, count>>}
 */
export async function countProductsByCategory() {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("category_id");
    if (error) throw error;
    const map = new Map();
    (data || []).forEach((p) => {
      if (p.category_id == null) return;
      map.set(p.category_id, (map.get(p.category_id) || 0) + 1);
    });
    return map;
  } catch (err) {
    console.error("Error counting products per category:", err);
    return new Map();
  }
}
