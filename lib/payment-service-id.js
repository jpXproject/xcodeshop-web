/**
 * Indonesia Payment Service
 *
 * Complete payment integration for Indonesian market
 * Supports: QRIS, E-Wallets, VA, Convenience Stores, Credit Card, PayLater
 */

import { supabase } from "./supabase";
import { PAYMENT_METHODS_ID, calculateTotal } from "./payment-methods-id";

// Get active payment methods from settings
export async function getActivePaymentMethods() {
  try {
    const { data } = await supabase
      .from("settings")
      .select("active_payments")
      .limit(1)
      .maybeSingle();

    const active = data?.active_payments || ["qris", "gopay", "dana"];

    return active
      .map((id) => PAYMENT_METHODS_ID[id])
      .filter(Boolean);
  } catch (error) {
    // Default methods if settings not available
    return [
      PAYMENT_METHODS_ID.qris,
      PAYMENT_METHODS_ID.gopay,
      PAYMENT_METHODS_ID.dana,
    ];
  }
}

/**
 * Create payment link using Midtrans
 */
export async function createPaymentLink({
  orderId,
  amount,
  paymentMethod,
  customerEmail,
  customerPhone,
  customerName,
  items = [],
}) {
  const method = PAYMENT_METHODS_ID[paymentMethod];
  if (!method) {
    throw new Error("Metode pembayaran tidak valid");
  }

  const totalWithFee = calculateTotal(amount, paymentMethod);

  // Map to Midtrans payment methods
  const midtransMethod = mapToMidtransMethod(paymentMethod);

  const payload = {
    transaction_details: {
      order_id: orderId,
      gross_amount: totalWithFee,
    },
    customer_details: {
      email: customerEmail,
      phone: customerPhone,
      first_name: customerName || "Customer",
    },
    item_details: items.length > 0
      ? items.map(item => ({
          id: item.id || item.name,
          name: item.name,
          price: item.price,
          quantity: item.qty || 1,
        }))
      : [{
          id: orderId,
          name: "Pesanan XCodeShop",
          price: totalWithFee,
          quantity: 1,
        }],
    payment_type: midtransMethod,
  };

  // Add specific payment method details
  if (midtransMethod === "bank_transfer") {
    payload.bank_transfer = {
      bank: getBankFromMethod(paymentMethod),
    };
  }

  // For e-wallets, use direct API
  if (["gopay", "dana", "ovo", "shopeepay", "linkaja"].includes(paymentMethod)) {
    payload.echannel = {}; // Required for e-money
  }

  return {
    orderId,
    amount: totalWithFee,
    method: method,
    payload,
  };
}

/**
 * Map our payment method to Midtrans format
 */
function mapToMidtransMethod(paymentMethod) {
  const mapping = {
    qris: "qris",
    gopay: "gojek",
    dana: "dana",
    ovo: "ovo",
    shopeepay: "shopeepay",
    linkaja: "linkaja",
    bca_va: "bank_transfer",
    mandiri_va: "bank_transfer",
    bni_va: "bank_transfer",
    bri_va: "bank_transfer",
    permata_va: "bank_transfer",
    indomaret: "cstore",
    alfamart: "cstore",
    credit_card: "credit_card",
    kredivo: "kredivo",
    akulaku: "akulaku",
  };
  return mapping[paymentMethod] || "qris";
}

/**
 * Get bank name from payment method
 */
function getBankFromMethod(paymentMethod) {
  const banks = {
    bca_va: "bca",
    mandiri_va: "mandiri",
    bni_va: "bni",
    bri_va: "bri",
    permata_va: "permata",
  };
  return banks[paymentMethod] || "bca";
}

/**
 * Get payment instructions for customer
 */
export function getPaymentInstructions(methodId, amount, orderId) {
  const method = PAYMENT_METHODS_ID[methodId];
  if (!method) return null;

  const instructions = {
    qris: {
      title: "Pembayaran QRIS",
      steps: [
        "Buka aplikasi e-wallet atau m-banking Anda",
        "Pilih menu QRIS / Scan QR",
        "Scan kode QR yang tersedia",
        "Masukkan nominal Rp " + amount.toLocaleString("id-ID"),
        "Konfirmasi pembayaran",
      ],
    },
    gopay: {
      title: "Pembayaran GoPay",
      steps: [
        "Buka aplikasi Gojek",
        "Pilih menu Bayar",
        "Scan QRIS atau masukkan nomor",
        "Masukkan nominal Rp " + amount.toLocaleString("id-ID"),
        "Konfirmasi dengan PIN",
      ],
    },
    dana: {
      title: "Pembayaran DANA",
      steps: [
        "Buka aplikasi DANA",
        "Pilih Bayar / Scan QR",
        "Scan QRIS",
        "Masukkan nominal Rp " + amount.toLocaleString("id-ID"),
        "Konfirmasi dengan PIN",
      ],
    },
    ovo: {
      title: "Pembayaran OVO",
      steps: [
        "Buka aplikasi OVO",
        "Pilih Pay / Scan QR",
        "Scan QRIS",
        "Masukkan nominal Rp " + amount.toLocaleString("id-ID"),
        "Konfirmasi dengan PIN",
      ],
    },
    // Virtual Account
    bca_va: {
      title: "Pembayaran BCA Virtual Account",
      steps: [
        "Buka BCA mobile/mobi",
        "Pilih Transfer > Virtual Account",
        "Masukkan nomor VA: 8808" + orderId.replace("XCS-", ""),
        "Masukkan nominal Rp " + amount.toLocaleString("id-ID"),
        "Konfirmasi dengan PIN",
      ],
    },
    mandiri_va: {
      title: "Pembayaran Mandiri Virtual Account",
      steps: [
        "Buka Mandiri Online",
        "Pilih Pembayaran > Virtual Account",
        "Masukkan nomor VA: 8808" + orderId.replace("XCS-", ""),
        "Masukkan nominal Rp " + amount.toLocaleString("id-ID"),
        "Konfirmasi dengan PIN",
      ],
    },
    bni_va: {
      title: "Pembayaran BNI Virtual Account",
      steps: [
        "Buka BNIB mobile",
        "Pilih Transfer > Virtual Account",
        "Masukkan nomor VA: 8808" + orderId.replace("XCS-", ""),
        "Masukkan nominal Rp " + amount.toLocaleString("id-ID"),
        "Konfirmasi dengan PIN",
      ],
    },
    bri_va: {
      title: "Pembayaran BRI Virtual Account",
      steps: [
        "Buka BRImo",
        "Pilih Transfer > Virtual Account",
        "Masukkan nomor VA: 8808" + orderId.replace("XCS-", ""),
        "Masukkan nominal Rp " + amount.toLocaleString("id-ID"),
        "Konfirmasi dengan PIN",
      ],
    },
    // Convenience Store
    indomaret: {
      title: "Pembayaran Indomaret",
      steps: [
        "Datang ke Indomaret terdekat",
        "Kasir: 'Saya ingin pembayaran online'",
        "Berikan nomor: " + orderId,
        "Bayarkan Rp " + amount.toLocaleString("id-ID"),
        "Simpan struk sebagai bukti",
      ],
    },
    alfamart: {
      title: "Pembayaran Alfamart",
      steps: [
        "Datang ke Alfamart/Alfamidi terdekat",
        "Kasir: 'Saya ingin pembayaran线上'",
        "Berikan nomor: " + orderId,
        "Bayarkan Rp " + amount.toLocaleString("id-ID"),
        "Simpan struk sebagai bukti",
      ],
    },
  };

  return instructions[methodId] || {
    title: method.name,
    steps: ["Ikuti instruksi pada aplikasi pembayaran"],
  };
}

/**
 * Check if payment method is available for amount
 */
export function isPaymentAvailable(methodId, amount) {
  const method = PAYMENT_METHODS_ID[methodId];
  if (!method) return false;
  return amount >= method.minAmount;
}
