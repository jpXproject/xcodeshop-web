/**
 * Inventory management service
 */

import { supabase } from "./supabase";

/**
 * Update product inventory after purchase
 * @param {Number} productId - Product ID
 * @param {Number} quantityToDeduct - Quantity to deduct
 * @returns {Promise<Object>} Updated product data
 */
export async function deductInventory(productId, quantityToDeduct = 1) {
  try {
    // Get current inventory
    const { data: product, error: fetchError } = await supabase
      .from("products")
      .select("inventory_quantity, reorder_threshold")
      .eq("id", productId)
      .single();

    if (fetchError) throw fetchError;

    const newQuantity = Math.max(0, product.inventory_quantity - quantityToDeduct);
    
    // Determine reorder status
    let reorderStatus = "in_stock";
    if (newQuantity === 0) {
      reorderStatus = "reorder_needed";
    } else if (newQuantity <= product.reorder_threshold) {
      reorderStatus = "low_stock";
    }

    // Update inventory
    const { data, error } = await supabase
      .from("products")
      .update({
        inventory_quantity: newQuantity,
        reorder_status: reorderStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", productId)
      .select();

    if (error) throw error;
    return data[0];
  } catch (err) {
    console.error("Error deducting inventory:", err);
    throw err;
  }
}

/**
 * Restore inventory (e.g., when order is cancelled)
 * @param {Number} productId - Product ID
 * @param {Number} quantityToAdd - Quantity to add back
 * @returns {Promise<Object>} Updated product data
 */
export async function restoreInventory(productId, quantityToAdd = 1) {
  try {
    const { data: product, error: fetchError } = await supabase
      .from("products")
      .select("inventory_quantity, reorder_threshold")
      .eq("id", productId)
      .single();

    if (fetchError) throw fetchError;

    const newQuantity = product.inventory_quantity + quantityToAdd;
    
    // Determine reorder status
    let reorderStatus = "in_stock";
    if (newQuantity === 0) {
      reorderStatus = "reorder_needed";
    } else if (newQuantity <= product.reorder_threshold) {
      reorderStatus = "low_stock";
    }

    const { data, error } = await supabase
      .from("products")
      .update({
        inventory_quantity: newQuantity,
        reorder_status: reorderStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", productId)
      .select();

    if (error) throw error;
    return data[0];
  } catch (err) {
    console.error("Error restoring inventory:", err);
    throw err;
  }
}

/**
 * Get products that need reordering
 * @returns {Promise<Array>} Products with low or no inventory
 */
export async function getReorderAlert() {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("id, name, inventory_quantity, reorder_threshold, reorder_status")
      .neq("reorder_status", "in_stock")
      .order("inventory_quantity", { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("Error fetching reorder alerts:", err);
    return [];
  }
}

/**
 * Get inventory statistics
 * @returns {Promise<Object>} Inventory statistics
 */
export async function getInventoryStats() {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("inventory_quantity, reorder_status");

    if (error) throw error;

    const stats = {
      totalProducts: data?.length || 0,
      totalInventory: data?.reduce((sum, p) => sum + (p.inventory_quantity || 0), 0) || 0,
      inStock: data?.filter(p => p.reorder_status === "in_stock").length || 0,
      lowStock: data?.filter(p => p.reorder_status === "low_stock").length || 0,
      reorderNeeded: data?.filter(p => p.reorder_status === "reorder_needed").length || 0,
    };

    return stats;
  } catch (err) {
    console.error("Error getting inventory stats:", err);
    return {
      totalProducts: 0,
      totalInventory: 0,
      inStock: 0,
      lowStock: 0,
      reorderNeeded: 0,
    };
  }
}

/**
 * Set inventory for a product
 * @param {Number} productId - Product ID
 * @param {Number} quantity - New quantity
 * @returns {Promise<Object>} Updated product data
 */
export async function setInventory(productId, quantity) {
  try {
    const { data: product, error: fetchError } = await supabase
      .from("products")
      .select("reorder_threshold")
      .eq("id", productId)
      .single();

    if (fetchError) throw fetchError;

    let reorderStatus = "in_stock";
    if (quantity === 0) {
      reorderStatus = "reorder_needed";
    } else if (quantity <= product.reorder_threshold) {
      reorderStatus = "low_stock";
    }

    const { data, error } = await supabase
      .from("products")
      .update({
        inventory_quantity: quantity,
        reorder_status: reorderStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", productId)
      .select();

    if (error) throw error;
    return data[0];
  } catch (err) {
    console.error("Error setting inventory:", err);
    throw err;
  }
}
