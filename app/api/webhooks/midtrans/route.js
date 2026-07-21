/**
 * Midtrans Payment Notification Webhook
 *
 * Endpoint: /api/webhooks/midtrans
 *
 * This endpoint receives payment notifications from Midtrans
 * and updates the order status accordingly.
 */

import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { notifyAdminPaymentReceived } from "@/lib/whatsapp-service";

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      order_id,
      transaction_status,
      payment_type,
      gross_amount,
      transaction_time,
    } = body;

    console.log("=== MIDTRANS WEBHOOK ===");
    console.log("Order ID:", order_id);
    console.log("Status:", transaction_status);
    console.log("Payment Type:", payment_type);

    // Validate required fields
    if (!order_id || !transaction_status) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Map Midtrans status to our status
    let newStatus;
    switch (transaction_status) {
      case "settlement":
      case "capture":
        newStatus = "paid";
        break;
      case "pending":
        newStatus = "waiting";
        break;
      case "deny":
      case "expire":
      case "cancel":
        newStatus = "cancelled";
        break;
      default:
        newStatus = "waiting";
    }

    // Get current order to notify admin
    const { data: order } = await supabase
      .from("orders")
      .select("id, username, display_name, total, status")
      .eq("id", order_id)
      .maybeSingle();

    // Update order status
    const { error: updateError } = await supabase
      .from("orders")
      .update({
        status: newStatus,
        payment_type: payment_type,
        updated_at: new Date().toISOString(),
      })
      .eq("id", order_id);

    if (updateError) {
      console.error("Failed to update order:", updateError);
      return NextResponse.json(
        { error: "Failed to update order" },
        { status: 500 }
      );
    }

    // Send notification to admin if payment successful
    if (newStatus === "paid" && order) {
      try {
        await notifyAdminPaymentReceived({
          invoiceId: order_id,
          customerName: order.display_name || order.username,
          amount: gross_amount || order.total,
        });
      } catch (notifyError) {
        console.warn("Admin notification failed:", notifyError);
      }
    }

    return NextResponse.json({
      success: true,
      order_id,
      status: newStatus,
    });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Handle GET for testing
export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "Midtrans webhook endpoint is active",
    timestamp: new Date().toISOString(),
  });
}
