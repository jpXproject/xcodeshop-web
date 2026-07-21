/**
 * Email & Notification service - Invoice & order notifications.
 *
 * Note: For production, integrate with:
 * - Resend (resend.com) - recommended for Next.js
 * - SendGrid
 * - Supabase Edge Functions + SMTP
 */

import { supabase } from "./supabase";

/**
 * Send invoice email to customer
 * In production, replace with actual email provider (Resend, SendGrid, etc.)
 */
export async function sendInvoiceEmail({ toEmail, invoiceId, customerName, items, total, paymentMethod }) {
  const itemsList = items.map(item => `<li>${item.name} x${item.qty} - Rp ${Number(item.price * item.qty).toLocaleString("id-ID")}</li>`).join("");

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #0B0D10; color: #F2F3F5; margin: 0; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; background: #161A22; border-radius: 12px; padding: 30px; }
    .header { text-align: center; border-bottom: 1px solid #242A35; padding-bottom: 20px; margin-bottom: 20px; }
    .logo { background: #E2231A; color: white; padding: 10px 20px; border-radius: 8px; font-weight: bold; display: inline-block; }
    h1 { color: #F2F3F5; margin: 20px 0 10px; }
    .invoice-info { background: #12151C; padding: 15px; border-radius: 8px; margin: 20px 0; }
    .invoice-info p { margin: 5px 0; color: #8B93A7; }
    .invoice-info strong { color: #F2F3F5; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th { text-align: left; padding: 12px; background: #12151C; color: #8B93A7; }
    td { padding: 12px; border-bottom: 1px solid #242A35; }
    .total { text-align: right; font-size: 18px; font-weight: bold; color: #F5C518; }
    .footer { text-align: center; margin-top: 30px; color: #8B93A7; font-size: 12px; }
    .btn { display: inline-block; background: #E2231A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">XC</div>
      <h1>Invoice #${invoiceId}</h1>
      <p style="color: #8B93A7">Terima kasih atas pesanan Anda!</p>
    </div>

    <div class="invoice-info">
      <p><strong>Nama:</strong> ${customerName}</p>
      <p><strong>Invoice:</strong> #${invoiceId}</p>
      <p><strong>Tanggal:</strong> ${new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</p>
      <p><strong>Metode Pembayaran:</strong> ${paymentMethod === "qris" ? "QRIS" : "Virtual Account"}</p>
    </div>

    <table>
      <thead>
        <tr>
          <th>Item</th>
          <th>Qty</th>
          <th>Harga</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        ${itemsList}
      </tbody>
    </table>

    <p class="total">Total: Rp ${Number(total).toLocaleString("id-ID")}</p>

    <div style="text-align: center;">
      <a href="#" class="btn">Lacak Pesanan</a>
    </div>

    <div class="footer">
      <p>XCodeShop - Toko Item & Top Up Roblox Fish It</p>
      <p>Jika ada pertanyaan, hubungi kami di support@xcodeshop.com</p>
    </div>
  </div>
</body>
</html>
  `;

  // Log email to console (development)
  console.log("=== INVOICE EMAIL ===");
  console.log(`To: ${toEmail}`);
  console.log(`Subject: Invoice #${invoiceId} - XCodeShop`);
  console.log(`HTML Length: ${htmlContent.length} chars`);

  // Store email in database for later sending
  try {
    await supabase.from("email_queue").insert({
      to_email: toEmail,
      subject: `Invoice #${invoiceId} - XCodeShop`,
      html_content: htmlContent,
      status: "pending",
      order_id: invoiceId,
    });
  } catch (e) {
    console.warn("Email queue table not ready:", e.message);
  }

  return { success: true, message: "Invoice email queued" };
}

/**
 * Send order confirmation to admin
 */
export async function notifyAdminOrder({ orderId, customerName, items, total, whatsapp }) {
  const itemsList = items.map(item => `${item.name} x${item.qty}`).join(", ");

  const message = `
🛒 *Pesanan Baru - XCodeShop*

*Invoice:* ${orderId}
*Pelanggan:* ${customerName}
*WhatsApp:* ${whatsapp}
*Items:* ${itemsList}
*Total:* Rp ${Number(total).toLocaleString("id-ID")}

Silakan cek dashboard admin untuk memproses pesanan.
  `.trim();

  console.log("=== ADMIN NOTIFICATION ===");
  console.log(message);

  return { success: true, message: "Admin notification sent" };
}

/**
 * Get email template for payment instructions
 */
export function getPaymentInstructionsHtml(method, total, invoiceId) {
  if (method === "qris") {
    return `
      <div style="background: #12151C; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #F2F3F5; margin-top: 0;">Pembayaran via QRIS</h3>
        <ol style="color: #8B93A7; line-height: 1.8;">
          <li>Buka aplikasi e-wallet atau m-banking Anda</li>
          <li>Pilih menu QRIS / Scan QR</li>
          <li>Scan kode QR yang tersedia</li>
          <li>Masukkan nominal Rp ${Number(total).toLocaleString("id-ID")}</li>
          <li>Konfirmasi pembayaran</li>
        </ol>
        <p style="color: #8B93A7; font-size: 12px;">Pembelian akan diproses otomatis setelah pembayaran berhasil.</p>
      </div>
    `;
  } else {
    return `
      <div style="background: #12151C; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #F2F3F5; margin-top: 0;">Pembayaran via Virtual Account</h3>
        <ol style="color: #8B93A7; line-height: 1.8;">
          <li>Masuk ke aplikasi m-banking Anda</li>
          <li>Pilih menu Transfer > Virtual Account</li>
          <li>Masukkan nomor VA: <strong>8808 ${invoiceId.replace("XCS-", "")}</strong></li>
          <li>Masukkan nominal Rp ${Number(total).toLocaleString("id-ID")}</li>
          <li>Konfirmasi dengan PIN/OTP</li>
        </ol>
        <p style="color: #8B93A7; font-size: 12px;">Pembelian akan diproses setelah pembayaran diverifikasi (maks 24 jam).</p>
      </div>
    `;
  }
}
