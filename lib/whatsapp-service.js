/**
 * WhatsApp Notification Service
 *
 * Supports multiple providers:
 * - Fonnte ( Indonesian - https://fonnte.com )
 * - Wati (https://wati.io)
 * - Ultrah (https://ultrah.co.id)
 * - Custom WhatsApp API
 *
 * Configure via NEXT_PUBLIC_WHATSAPP_PROVIDER env var
 */

import { supabase } from "./supabase";

const WHATSAPP_PROVIDER = process.env.NEXT_PUBLIC_WHATSAPP_PROVIDER || "fonnte";
const WHATSAPP_API_KEY = process.env.NEXT_PUBLIC_WHATSAPP_API_KEY;
const ADMIN_WHATSAPP = process.env.NEXT_PUBLIC_ADMIN_WHATSAPP;

/**
 * Send WhatsApp message
 */
export async function sendWhatsApp({ to, message }) {
  // If no provider configured, just log (development mode)
  if (!WHATSAPP_API_KEY) {
    console.log("=== WHATSAPP MESSAGE (Simulation) ===");
    console.log(`To: ${to}`);
    console.log(`Message: ${message}`);
    console.log("WhatsApp provider not configured - run in simulation mode");
    return { success: true, simulated: true };
  }

  try {
    let result;

    switch (WHATSAPP_PROVIDER) {
      case "fonnte":
        result = await sendViaFonnte(to, message);
        break;
      case "wati":
        result = await sendViaWati(to, message);
        break;
      default:
        result = await sendViaFonnte(to, message);
    }

    return result;
  } catch (error) {
    console.error("WhatsApp send error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Send via Fonnte API
 */
async function sendViaFonnte(target, message) {
  const url = "https://fonnte.com/api/send-message.php";

  const formData = new URLSearchParams();
  formData.append("token", WHATSAPP_API_KEY);
  formData.append("to", target.replace(/^0/, "62"));
  formData.append("message", message);

  const response = await fetch(url, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (data.status === true) {
    return { success: true, data };
  } else {
    throw new Error(data.message || "Gagal mengirim WhatsApp");
  }
}

/**
 * Send via Wati API
 */
async function sendViaWati(phone, message) {
  const url = `https://api.wati.io/api/v1/sendTemplateMessage?whatsappNumber=${phone.replace(/^0/, "62")}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${WHATSAPP_API_KEY}`,
    },
    body: JSON.stringify({
      parameters: ["message"],
      message: message,
    }),
  });

  const data = await response.json();

  if (response.ok) {
    return { success: true, data };
  } else {
    throw new Error(data.message || "Gagal mengirim WhatsApp");
  }
}

/**
 * Send order confirmation to customer
 */
export async function sendOrderConfirmation({ to, invoiceId, customerName, items, total }) {
  const itemsText = items.map(i => `${i.name} (x${i.qty})`).join(", ");

  const message = `
*XCodeShop - Konfirmasi Pesanan*

Halo ${customerName}! 🎮

Pesanan kamu telah kami terima.

📦 *Detail Pesanan:*
${itemsText}

💰 *Total:* Rp ${Number(total).toLocaleString("id-ID")}

📋 *Invoice:* ${invoiceId}

Silakan selesaikan pembayaran. Pesanan akan diproses setelah pembayaran terkonfirmasi.

Terima kasih! 🙏
  `.trim();

  return sendWhatsApp({ to, message });
}

/**
 * Send payment confirmation to customer
 */
export async function sendPaymentConfirmation({ to, invoiceId, customerName }) {
  const message = `
*XCodeShop - Pembayaran Dikonfirmasi* ✅

Halo ${customerName}!

Pembayaran untuk invoice *${invoiceId}* telah kami terima.

Pesananmu sedang kami proses dan akan segera dikirim ke akun Roblox kamu.

Terima kasih! 🎮
  `.trim();

  return sendWhatsApp({ to, message });
}

/**
 * Notify admin of new order
 */
export async function notifyAdminNewOrder({ invoiceId, customerName, whatsapp, items, total }) {
  if (!ADMIN_WHATSAPP) {
    console.log("Admin WhatsApp not configured, skipping notification");
    return { success: true, simulated: true };
  }

  const itemsText = items.map(i => `• ${i.name} x${i.qty} = Rp ${Number(i.price * i.qty).toLocaleString("id-ID")}`).join("\n");

  const message = `
*🛒 PESANAN BARU - XCodeShop*

*Invoice:* ${invoiceId}
*Pelanggan:* ${customerName}
*WA:* ${whatsapp}

*Items:*
${itemsText}

*Total:* Rp ${Number(total).toLocaleString("id-ID")}

Mohon segera diproses!
  `.trim();

  return sendWhatsApp({ to: ADMIN_WHATSAPP, message });
}

/**
 * Notify admin of payment received
 */
export async function notifyAdminPaymentReceived({ invoiceId, customerName, amount }) {
  if (!ADMIN_WHATSAPP) {
    return { success: true, simulated: true };
  }

  const message = `
*💰 PEMBAYARAN DITERIMA*

*Invoice:* ${invoiceId}
*Pelanggan:* ${customerName}
*Total:* Rp ${Number(amount).toLocaleString("id-ID")}

Segera proses pesanan!
  `.trim();

  return sendWhatsApp({ to: ADMIN_WHATSAPP, message });
}
