/**
 * Indonesia & Asia Payment Methods Configuration
 *
 * Payment methods available for Indonesian/Asian market:
 * - QRIS (all e-wallets)
 * - E-Wallets (GoPay, Dana, OVO, ShopeePay, LinkAja)
 * - Bank Transfer (Virtual Account)
 * - Convenience Store (Indomaret, Alfamart)
 * - Credit Card
 * - PayLater (Kredivo, Akulaku)
 */

export const PAYMENT_METHODS_ID = {
  // QRIS - Semua e-wallet & m-banking
  qris: {
    id: "qris",
    name: "QRIS",
    description: "GoPay, OVO, Dana, ShopeePay, LinkAja, BCA, Mandiri, BRI, dll",
    icon: "📱",
    fee: 0,
    minAmount: 10000,
    available: true,
  },

  // E-Wallets
  gopay: {
    id: "gopay",
    name: "GoPay",
    description: "Bayar langsung via Gojek",
    icon: "🟢",
    fee: 0,
    minAmount: 10000,
    available: true,
  },
  dana: {
    id: "dana",
    name: "Dana",
    description: "Bayar langsung via DANA",
    icon: "🟦",
    fee: 0,
    minAmount: 10000,
    available: true,
  },
  ovo: {
    id: "ovo",
    name: "OVO",
    description: "Bayar langsung via OVO",
    icon: "🟣",
    fee: 0,
    minAmount: 10000,
    available: true,
  },
  shopeepay: {
    id: "shopeepay",
    name: "ShopeePay",
    description: "Bayar langsung via Shopee",
    icon: "🟠",
    fee: 0,
    minAmount: 10000,
    available: true,
  },
  linkaja: {
    id: "linkaja",
    name: "LinkAja",
    description: "Bayar langsung via LinkAja",
    icon: "🔴",
    fee: 0,
    minAmount: 10000,
    available: true,
  },

  // Bank Virtual Account
  bca_va: {
    id: "bca_va",
    name: "BCA Virtual Account",
    description: "Transfer via BCA mobile/internet banking",
    icon: "🏦",
    fee: 4000,
    minAmount: 10000,
    available: true,
  },
  mandiri_va: {
    id: "mandiri_va",
    name: "Mandiri Virtual Account",
    description: "Transfer via Mandiri online banking",
    icon: "🏦",
    fee: 4000,
    minAmount: 10000,
    available: true,
  },
  bni_va: {
    id: "bni_va",
    name: "BNI Virtual Account",
    description: "Transfer via BNI mobile/internet banking",
    icon: "🏦",
    fee: 4000,
    minAmount: 10000,
    available: true,
  },
  bri_va: {
    id: "bri_va",
    name: "BRI Virtual Account",
    description: "Transfer via BRImo/internet banking",
    icon: "🏦",
    fee: 4000,
    minAmount: 10000,
    available: true,
  },
  permata_va: {
    id: "permata_va",
    name: "Permata Virtual Account",
    description: "Transfer via PermataBank",
    icon: "🏦",
    fee: 4000,
    minAmount: 10000,
    available: true,
  },

  // Convenience Store
  indomaret: {
    id: "indomaret",
    name: "Indomaret",
    description: "Bayar di Indomaret terdekat",
    icon: "🏪",
    fee: 2500,
    minAmount: 5000,
    available: true,
  },
  alfamart: {
    id: "alfamart",
    name: "Alfamart",
    description: "Bayar di Alfamart/Alfamidi terdekat",
    icon: "🏪",
    fee: 2500,
    minAmount: 5000,
    available: true,
  },

  // Credit Card
  credit_card: {
    id: "credit_card",
    name: "Kartu Kredit",
    description: "Visa, Mastercard, JCB",
    icon: "💳",
    fee: 2900,
    minAmount: 10000,
    available: true,
  },

  // PayLater
  kredivo: {
    id: "kredivo",
    name: "Kredivo",
    description: "Bayar Nanti dengan Kredivo",
    icon: "📊",
    fee: 0,
    minAmount: 50000,
    available: true,
  },
  akulaku: {
    id: "akulaku",
    name: "Akulaku",
    description: "Cicilan dengan Akulaku",
    icon: "📊",
    fee: 0,
    minAmount: 50000,
    available: true,
  },
};

// Get all available payment methods
export function getAvailablePaymentMethods() {
  return Object.values(PAYMENT_METHODS_ID).filter((m) => m.available);
}

// Get payment method by ID
export function getPaymentMethod(id) {
  return PAYMENT_METHODS_ID[id];
}

// Calculate total with fee
export function calculateTotal(amount, paymentMethodId) {
  const method = PAYMENT_METHODS_ID[paymentMethodId];
  if (!method) return amount;
  return amount + method.fee;
}

// Format payment method for display
export function formatPaymentMethod(method) {
  return {
    ...method,
    formattedFee: method.fee === 0 ? "Gratis" : `Rp ${method.fee.toLocaleString("id-ID")}`,
    formattedMin: `Min. Rp ${method.minAmount.toLocaleString("id-ID")}`,
  };
}
