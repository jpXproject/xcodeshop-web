/**
 * Payment service - Midtrans integration for real payments.
 */

import { supabase } from "./supabase";

const MIDTRANS_SERVER_KEY = process.env.NEXT_PUBLIC_MIDTRANS_SERVER_KEY;
const MIDTRANS_CLIENT_KEY = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY;
const IS_PRODUCTION = process.env.NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION === "true";

const MIDTRANS_API_URL = IS_PRODUCTION
  ? "https://app.midtrans.com/snap/v1"
  : "https://app.sandbox.midtrans.com/snap/v1";

/**
 * Get Midtrans client key for frontend
 */
export function getMidtransClientKey() {
  return MIDTRANS_CLIENT_KEY || "";
}

/**
 * Check if Midtrans is configured
 */
export function isMidtransConfigured() {
  return !!MIDTRANS_SERVER_KEY;
}

/**
 * Create Midtrans payment token/snap token
 */
export async function createPayment({
  orderId,
  amount,
  customerEmail,
  customerPhone,
  customerName,
  itemDetails = [],
}) {
  if (!MIDTRANS_SERVER_KEY) {
    throw new Error("Midtrans belum dikonfigurasi. Gunakan mode simulasi.");
  }

  const payload = {
    transaction_details: {
      order_id: orderId,
      gross_amount: Math.round(amount),
    },
    customer_details: {
      email: customerEmail,
      phone: customerPhone,
      first_name: customerName || "Customer",
    },
    item_details: itemDetails.length > 0 ? itemDetails : [
      {
        id: orderId,
        name: "Pesanan XCodeShop",
        price: Math.round(amount),
        quantity: 1,
      },
    ],
    callbacks: {
      finish: `${typeof window !== "undefined" ? window.location.origin : ""}/order?success=true&order_id=${orderId}`,
    },
  };

  try {
    const response = await fetch(`${MIDTRANS_API_URL}/transactions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(`${MIDTRANS_SERVER_KEY}:`).toString("base64")}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (data.token) {
      return {
        token: data.token,
        redirectUrl: data.redirect_url,
      };
    } else {
      throw new Error(data.status_message || "Gagal membuat payment token");
    }
  } catch (error) {
    console.error("Midtrans error:", error);
    throw new Error("Gagal membuat pembayaran. Silakan coba lagi.");
  }
}

/**
 * Check payment status from Midtrans
 */
export async function checkPaymentStatus(orderId) {
  if (!MIDTRANS_SERVER_KEY) {
    return { status: "simulation", transaction_status: "settlement" };
  }

  try {
    const response = await fetch(
      `${MIDTRANS_API_URL.replace("snap", "api")}/${orderId}/status`,
      {
        method: "GET",
        headers: {
          Authorization: `Basic ${Buffer.from(`${MIDTRANS_SERVER_KEY}:`).toString("base64")}`,
        },
      }
    );

    const data = await response.json();
    return {
      status: data.transaction_status,
      orderId: data.order_id,
      amount: data.gross_amount,
    };
  } catch (error) {
    console.error("Midtrans status check error:", error);
    return { status: "error", transaction_status: "unknown" };
  }
}

/**
 * Get available payment methods from settings
 */
export async function getActivePaymentMethods() {
  try {
    const { data } = await supabase
      .from("settings")
      .select("active_payments")
      .limit(1)
      .maybeSingle();

    return data?.active_payments || ["qris", "gopay", "dana"];
  } catch {
    return ["qris", "gopay", "dana"];
  }
}
