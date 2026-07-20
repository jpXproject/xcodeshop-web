import { supabase } from "./supabase";

/**
 * Secure service to fetch order information via RPC function
 * Only exposes public order data (username, product, status, dates)
 * Email and payment details are NOT exposed
 */

/**
 * Get order details by invoice ID (safe, read-only RPC call)
 * @param {string} invoiceId - Invoice ID in format "XCS-00001"
 * @returns {Promise<Object|null>} Order details or null if not found
 */
export async function getOrderByInvoiceId(invoiceId) {
  try {
    const { data, error } = await supabase.rpc("get_order_by_id", {
      invoice_id: invoiceId,
    });

    if (error) {
      console.error("RPC error:", error);
      return null;
    }

    // get_order_by_id returns a single row, not an array
    return data && data.length > 0 ? data[0] : null;
  } catch (err) {
    console.error("Error fetching order:", err);
    return null;
  }
}

/**
 * Get all orders by email (limited data exposure)
 * @param {string} email - Email address
 * @returns {Promise<Array>} Array of order summaries
 */
export async function getOrdersByEmail(email) {
  try {
    const { data, error } = await supabase.rpc("get_order_by_email", {
      email_address: email,
    });

    if (error) {
      console.error("RPC error:", error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error("Error fetching orders:", err);
    return [];
  }
}

/**
 * Translate order status to readable Indonesian text
 * @param {string} status - Status code (waiting, paid, processing, completed, cancelled)
 * @returns {string} Translated status
 */
export function getStatusLabel(status) {
  const labels = {
    waiting: "Menunggu Pembayaran",
    paid: "Dibayar",
    processing: "Diproses",
    completed: "Selesai",
    cancelled: "Dibatalkan",
  };
  return labels[status] || status;
}

/**
 * Get color for order status badge
 * @param {string} status - Status code
 * @returns {string} Hex color code
 */
export function getStatusColor(status) {
  const colors = {
    waiting: "#B0B0B0", // textMuted
    paid: "#FF8C00", // secondary
    processing: "#F4B400", // primary
    completed: "#22C55E", // success
    cancelled: "#EF4444", // danger
  };
  return colors[status] || "#B0B0B0";
}
