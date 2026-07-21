/**
 * Admin orders service — query & status updates for the admin Orders panel.
 */

import { supabase } from "./supabase";

/**
 * Fetch all orders, joined with product name. Newest first.
 * @param {String} statusFilter - "semua" | "waiting" | "paid" | "processing" | "completed" | "cancelled"
 */
export async function fetchOrders(statusFilter = "semua") {
  try {
    let query = supabase
      .from("orders")
      .select(
        "id, product_id, username, display_name, whatsapp, email, notes, total, status, payment_method, midtrans_order_id, created_at, updated_at, products(name, image_url, tag)"
      )
      .order("created_at", { ascending: false });

    if (statusFilter !== "semua") {
      query = query.eq("status", statusFilter);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("Error fetching orders:", err);
    throw new Error("Gagal memuat daftar pesanan.");
  }
}

/**
 * Update order status.
 */
export async function updateOrderStatus(id, status) {
  try {
    const { data, error } = await supabase
      .from("orders")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error("Error updating order status:", err);
    throw new Error(err.message || "Gagal mengubah status pesanan.");
  }
}

/**
 * Dashboard aggregates — single round-trip, counts only.
 * Returns: { revenueToday, orderCountToday, pendingCount, activeProducts }
 */
export async function fetchDashboardStats() {
  try {
    // Start of today (UTC). Local timezone adjustment happens client-side in the page.
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayISO = todayStart.toISOString();

    const [ordersToday, pending, activeProds] = await Promise.all([
      supabase
        .from("orders")
        .select("total, status")
        .gte("created_at", todayISO)
        .neq("status", "cancelled"),
      supabase
        .from("orders")
        .select("id", { count: "exact", head: true })
        .in("status", ["waiting", "paid"]),
      supabase
        .from("products")
        .select("id", { count: "exact", head: true })
        .eq("is_active", true),
    ]);

    if (ordersToday.error) throw ordersToday.error;
    if (pending.error) throw pending.error;
    // activeProds may error if is_active column doesn't exist yet — soft-fail.
    const activeCount =
      activeProds.error || activeProds.count == null ? null : activeProds.count;

    const revenueToday = (ordersToday.data || []).reduce((sum, o) => sum + (o.total || 0), 0);
    const orderCountToday = (ordersToday.data || []).length;

    return {
      revenueToday,
      orderCountToday,
      pendingCount: pending.count ?? 0,
      activeProducts: activeCount,
    };
  } catch (err) {
    console.error("Error fetching dashboard stats:", err);
    return {
      revenueToday: 0,
      orderCountToday: 0,
      pendingCount: 0,
      activeProducts: null,
    };
  }
}
