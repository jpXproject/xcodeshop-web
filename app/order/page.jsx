"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Waves, ChevronLeft, QrCode, Copy, CircleCheck, MapPin, Loader2 } from "lucide-react";
import { COLORS, FONT_HEADING, FONT_BODY, rupiah, formatTime } from "@/lib/tokens";
import { supabase } from "@/lib/supabase";
import { loadCart, clearCart } from "@/lib/cart-service";
import { sendInvoiceEmail, notifyAdminOrder } from "@/lib/email-service";
import { sendOrderConfirmation, notifyAdminNewOrder } from "@/lib/whatsapp-service";
import GlobalStyles from "@/components/ui/GlobalStyles";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Loading from "@/components/ui/Loading";
import { ToastProvider, useToast } from "@/components/ui/Toast";

// ---------------------------------------------------------------------------
// XCodeShop — Halaman Pesan
// Cart-aware: reads localStorage cart and/or ?id= product query.
// ---------------------------------------------------------------------------

// Import Indonesia payment methods
import { PAYMENT_METHODS_ID, calculateTotal } from "@/lib/payment-methods-id";

// Use all Indonesia payment methods
const DEFAULT_PAYMENT_METHODS = Object.values(PAYMENT_METHODS_ID).filter(m => m.available);

async function generateInvoiceId() {
  try {
    const { data, error } = await supabase
      .from("orders")
      .select("id")
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) throw error;

    if (data && data.length > 0) {
      const lastId = data[0].id;
      const lastNum = parseInt(String(lastId).replace("XCS-", ""), 10) || 0;
      return `XCS-${String(lastNum + 1).padStart(5, "0")}`;
    }

    return "XCS-00001";
  } catch (err) {
    console.error("Error generating invoice ID:", err);
    return `XCS-${String(Math.floor(Math.random() * 99999)).padStart(5, "0")}`;
  }
}

function OrderPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productIdParam = searchParams.get("id");

  const [step, setStep] = useState(1);
  const [product, setProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [form, setForm] = useState({ username: "", displayName: "", whatsapp: "", email: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [method, setMethod] = useState("qris");
  const [countdown, setCountdown] = useState(59 * 60 + 59);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [invoice, setInvoice] = useState("");
  const [savingOrder, setSavingOrder] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoadingProduct(true);
        const cart = loadCart();

        // 1) Explicit product id from query
        if (productIdParam) {
          const { data, error } = await supabase
            .from("products")
            .select("id, name, tag, price, image_url")
            .eq("id", productIdParam)
            .limit(1)
            .maybeSingle();

          if (error) throw error;
          if (data) {
            setProduct(data);
            setCartItems([{ ...data, qty: 1 }]);
            return;
          }
        }

        // 2) Cart from homepage checkout
        if (cart.length > 0) {
          setCartItems(cart);
          setProduct(cart[0]);
          return;
        }

        // 3) Fallback: first featured product
        const { data, error } = await supabase
          .from("products")
          .select("id, name, tag, price, image_url")
          .eq("featured", true)
          .limit(1);

        if (error) throw error;

        if (data && data.length > 0) {
          setProduct(data[0]);
          setCartItems([{ ...data[0], qty: 1 }]);
        } else {
          const { data: fallbackData, error: fallbackError } = await supabase
            .from("products")
            .select("id, name, tag, price, image_url")
            .limit(1);

          if (fallbackError) throw fallbackError;
          if (fallbackData && fallbackData.length > 0) {
            setProduct(fallbackData[0]);
            setCartItems([{ ...fallbackData[0], qty: 1 }]);
          }
        }
      } catch (err) {
        console.error("Error fetching product:", err);
        showToast("Gagal memuat produk. Silakan refresh halaman.", "error");
      } finally {
        setLoadingProduct(false);
      }
    };

    fetchProduct();
  }, [showToast, productIdParam]);

  useEffect(() => {
    generateInvoiceId().then(setInvoice);
  }, []);

  useEffect(() => {
    if (step !== 3) return;
    const t = setInterval(() => setCountdown((c) => (c > 0 ? c - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [step]);

  const itemsSubtotal = useMemo(
    () => cartItems.reduce((sum, i) => sum + (i.price || 0) * (i.qty || 1), 0),
    [cartItems]
  );

  const selectedMethod = DEFAULT_PAYMENT_METHODS.find((m) => m.id === method);
  const total = itemsSubtotal + (selectedMethod?.fee || 0);

  if (loadingProduct) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center" style={{ background: COLORS.bg }}>
        <Loading label="Memuat produk..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="w-full min-h-screen" style={{ background: COLORS.bg, color: COLORS.text, fontFamily: FONT_BODY }}>
        <Header maxWidth="max-w-2xl" />
        <section className="max-w-2xl mx-auto px-4 sm:px-6 pt-8 pb-16">
          <Card>
            <p className="mb-4">Keranjang kosong dan produk tidak ditemukan.</p>
            <Button variant="primary" fullWidth onClick={() => router.push("/")}>
              Kembali Belanja
            </Button>
          </Card>
        </section>
      </div>
    );
  }

  const validate = () => {
    const e = {};
    if (!form.username.trim()) e.username = "Wajib diisi";
    if (!form.displayName.trim()) e.displayName = "Wajib diisi";
    if (!/^\d{8,15}$/.test(form.whatsapp.replace(/\D/g, ""))) e.whatsapp = "Nomor tidak valid";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Email tidak valid";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const goToPayment = () => {
    if (validate()) setStep(2);
  };

  const confirmPayment = async () => {
    try {
      setSavingOrder(true);

      const cartSummary = cartItems
        .map((i) => `${i.name} x${i.qty || 1}`)
        .join(", ");

      const { error } = await supabase.from("orders").insert([
        {
          id: invoice,
          product_id: product.id,
          username: form.username,
          display_name: form.displayName,
          whatsapp: "+62" + form.whatsapp.replace(/\D/g, ""),
          email: form.email,
          notes: [form.notes, cartItems.length > 1 ? `Cart: ${cartSummary}` : null].filter(Boolean).join(" | ") || null,
          total: total,
          status: "waiting",
          payment_method: method,
        },
      ]);

      if (error) throw error;

      // Send invoice email to customer
      try {
        await sendInvoiceEmail({
          toEmail: form.email,
          invoiceId: invoice,
          customerName: form.displayName || form.username,
          items: cartItems.map(i => ({ name: i.name, qty: i.qty || 1, price: i.price })),
          total: total,
          paymentMethod: method,
        });
      } catch (emailErr) {
        console.warn("Email notification failed:", emailErr);
      }

      // Send WhatsApp to customer
      try {
        await sendOrderConfirmation({
          to: "+62" + form.whatsapp.replace(/\D/g, ""),
          invoiceId: invoice,
          customerName: form.displayName || form.username,
          items: cartItems,
          total: total,
        });
      } catch (waErr) {
        console.warn("WhatsApp notification failed:", waErr);
      }

      // Notify admin
      try {
        await notifyAdminNewOrder({
          invoiceId: invoice,
          customerName: form.displayName || form.username,
          whatsapp: "+62" + form.whatsapp.replace(/\D/g, ""),
          items: cartItems,
          total: total,
        });
      } catch (adminErr) {
        console.warn("Admin notification failed:", adminErr);
      }

      showToast("Pesanan berhasil disimpan. Silakan selesaikan pembayaran.", "success");
      setCountdown(59 * 60 + 59);
      setStep(3);
    } catch (err) {
      console.error("Error saving order:", err);
      showToast("Gagal menyimpan pesanan. Silakan coba lagi.", "error");
    } finally {
      setSavingOrder(false);
    }
  };

  const checkStatus = () => {
    setCheckingStatus(true);
    setTimeout(() => {
      setCheckingStatus(false);
      clearCart();
      setStep(4);
    }, 900);
  };

  const copyInvoice = () => {
    navigator.clipboard?.writeText(invoice);
    showToast("Kode invoice disalin", "success");
  };

  const accentSoft = "rgba(226,35,26,0.1)";
  const accentBorder = "rgba(226,35,26,0.35)";

  return (
    <div className="w-full min-h-screen" style={{ background: COLORS.bg, color: COLORS.text, fontFamily: FONT_BODY }}>
      <GlobalStyles />
      <Header maxWidth="max-w-2xl" />

      <section className="max-w-2xl mx-auto px-4 sm:px-6 pt-8 pb-16">
        {step < 4 && (
          <div className="flex items-center gap-2 mb-6 text-xs" style={{ color: COLORS.textMuted }}>
            {step > 1 && (
              <button onClick={() => setStep(step - 1)} className="flex items-center gap-1 mr-2">
                <ChevronLeft size={14} /> Kembali
              </button>
            )}
            <span>Langkah {step} dari 3</span>
          </div>
        )}

        {step === 1 && (
          <>
            <Card className="mb-6">
              <h2 className="text-sm font-semibold mb-3" style={{ fontFamily: FONT_HEADING }}>
                Ringkasan Item
              </h2>
              <div className="flex flex-col gap-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0 overflow-hidden"
                      style={{ background: accentSoft, border: `1px solid ${accentBorder}` }}
                    >
                      {item.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.image_url} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <Waves size={20} style={{ color: COLORS.primary }} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs" style={{ color: COLORS.textMuted }}>
                        {item.tag || "Item"} · x{item.qty || 1}
                      </p>
                    </div>
                    <p className="text-sm font-semibold" style={{ color: COLORS.secondary }}>
                      {rupiah((item.price || 0) * (item.qty || 1))}
                    </p>
                  </div>
                ))}
              </div>
              <div
                className="flex justify-between mt-4 pt-3 text-sm font-semibold"
                style={{ borderTop: `1px solid ${COLORS.border}` }}
              >
                <span>Subtotal</span>
                <span style={{ color: COLORS.secondary }}>{rupiah(itemsSubtotal)}</span>
              </div>
            </Card>

            <Card>
              <h2 className="text-sm font-semibold mb-4" style={{ fontFamily: FONT_HEADING }}>
                Form Pemesanan
              </h2>

              <Input
                label="Username Roblox"
                required
                placeholder="Masukkan username"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                error={errors.username}
              />
              <Input
                label="Display Name Roblox"
                required
                placeholder="Nama yang bisa diubah"
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                error={errors.displayName}
              />
              <Input
                label="Nomor WhatsApp"
                required
                prefix="+62"
                placeholder="81234567890"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                error={errors.whatsapp}
              />
              <Input
                label="Email Aktif"
                required
                placeholder="nama@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                error={errors.email}
                hint={!errors.email ? "Invoice dan link akan dikirim ke email ini." : undefined}
              />
              <Input
                label="Catatan Tambahan"
                multiline
                rows={2}
                placeholder="Opsional"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />

              <div
                className="flex items-center gap-2 text-xs rounded-lg px-3 py-2.5 mb-4"
                style={{ background: "rgba(34,197,94,0.08)", border: `1px solid rgba(34,197,94,0.25)`, color: COLORS.success }}
              >
                <ShieldCheck size={14} />
                Pembayaran aman via Midtrans (simulasi aktif).
              </div>

              <Button variant="primary" fullWidth onClick={goToPayment}>
                Lanjut ke Pembayaran — {rupiah(itemsSubtotal)}
              </Button>
            </Card>
          </>
        )}

        {step === 2 && (
          <Card>
            <h2 className="text-sm font-semibold mb-4" style={{ fontFamily: FONT_HEADING }}>
              Ringkasan Pesanan
            </h2>

            <div className="text-xs mb-5" style={{ color: COLORS.textMuted }}>
              <div className="flex justify-between py-1">
                <span>Username Roblox</span>
                <span style={{ color: COLORS.text }}>{form.username}</span>
              </div>
              <div className="flex justify-between py-1">
                <span>WhatsApp</span>
                <span style={{ color: COLORS.text }}>+62{form.whatsapp}</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Email</span>
                <span style={{ color: COLORS.text }}>{form.email}</span>
              </div>
            </div>

            <h3 className="text-xs font-semibold mb-2" style={{ color: COLORS.text }}>
              Pilih Metode Pembayaran
            </h3>
            <div className="flex flex-col gap-2 mb-5">
              {DEFAULT_PAYMENT_METHODS.map((m) => {
                const active = method === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id)}
                    className="flex items-start gap-3 text-left rounded-lg p-3 transition-all duration-200 hover:scale-[1.01]"
                    style={{
                      background: active ? "rgba(226,35,26,0.08)" : COLORS.surface,
                      border: `1px solid ${active ? COLORS.primary : COLORS.border}`,
                      boxShadow: active ? "0 0 15px rgba(226,35,26,0.15)" : "none",
                    }}
                  >
                    <span className="text-xl mt-0.5 shrink-0">{m.icon}</span>
                    <div>
                      <p className="text-sm font-medium" style={{ color: COLORS.text }}>
                        {m.name}{" "}
                        {m.fee > 0 && (
                          <span className="text-[11px] font-normal" style={{ color: COLORS.textMuted }}>
                            (+{rupiah(m.fee)})
                          </span>
                        )}
                      </p>
                      <p className="text-[11px] mt-0.5" style={{ color: COLORS.textMuted }}>
                        {m.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg p-3 mb-5 text-xs" style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
              <div className="flex justify-between py-1">
                <span style={{ color: COLORS.textMuted }}>Harga Item</span>
                <span>{rupiah(itemsSubtotal)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span style={{ color: COLORS.textMuted }}>Biaya Admin</span>
                <span>{rupiah(selectedMethod?.fee || 0)}</span>
              </div>
              <div
                className="flex justify-between py-1.5 mt-1 font-semibold"
                style={{ borderTop: `1px solid ${COLORS.border}`, color: COLORS.secondary }}
              >
                <span>Total Akhir</span>
                <span>{rupiah(total)}</span>
              </div>
            </div>

            <Button variant="primary" fullWidth onClick={confirmPayment} disabled={savingOrder}>
              {savingOrder ? "Menyimpan pesanan..." : "Lanjutkan"}
            </Button>
          </Card>
        )}

        {step === 3 && (
          <Card className="text-center">
            <h2 className="text-sm font-semibold mb-1" style={{ fontFamily: FONT_HEADING }}>
              Instruksi Pembayaran
            </h2>
            <p className="text-xs mb-4" style={{ color: COLORS.textMuted }}>
              Selesaikan sebelum waktu habis agar pesanan segera diproses.
            </p>

            <Badge variant="danger" className="!inline-flex mb-5 !text-sm !font-semibold !px-4 !py-1.5">
              Batas waktu {formatTime(countdown)}
            </Badge>

            {method.startsWith("qris") || method === "gopay" || method === "dana" || method === "ovo" ? (
              <div
                className="w-44 h-44 mx-auto rounded-lg flex items-center justify-center mb-4"
                style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}
              >
                <QrCode size={72} style={{ color: COLORS.primary }} />
              </div>
            ) : (
              <div className="rounded-lg p-4 mb-4 text-left text-sm" style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
                <p style={{ color: COLORS.textMuted }}>Nomor Pembayaran</p>
                <p className="font-mono text-base font-semibold mt-1" style={{ color: COLORS.primary }}>
                  {method === "indomaret" || method === "alfamart"
                    ? invoice
                    : `8808 ${invoice.replace("XCS-", "").padStart(5, "0")}`}
                </p>
              </div>
            )}

            <p className="text-xs mb-1" style={{ color: COLORS.textMuted }}>
              Total Pembayaran
            </p>
            <p className="text-xl font-semibold mb-5" style={{ color: COLORS.secondary, fontFamily: FONT_HEADING }}>
              {rupiah(total)}
            </p>

            {checkingStatus ? (
              <Loading label="Memeriksa status pembayaran..." />
            ) : (
              <>
                <Button variant="primary" fullWidth onClick={checkStatus}>
                  Cek Status Pembayaran
                </Button>
                <p className="text-[11px] mt-2" style={{ color: COLORS.textMuted }}>
                  Simulasi: klik tombol di atas untuk melanjutkan ke status sukses.
                </p>
              </>
            )}
          </Card>
        )}

        {step === 4 && (
          <Card padding="lg" className="text-center">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: "rgba(34,197,94,0.1)" }}
            >
              <CircleCheck size={28} style={{ color: COLORS.success }} />
            </div>
            <h2 className="text-lg font-semibold mb-1" style={{ fontFamily: FONT_HEADING }}>
              Pesanan Berhasil Diproses!
            </h2>
            <p className="text-xs mb-5" style={{ color: COLORS.textMuted }}>
              Pembayaran sudah diverifikasi. Invoice sudah dikirim ke {form.email || "email kamu"}.
            </p>

            <div
              className="rounded-lg p-3 mb-5 flex items-center justify-between"
              style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}
            >
              <span className="font-mono text-sm" style={{ color: COLORS.primary }}>
                {invoice}
              </span>
              <button onClick={copyInvoice} className="flex items-center gap-1 text-xs" style={{ color: COLORS.textMuted }}>
                <Copy size={13} /> Salin
              </button>
            </div>

            <Button
              variant="primary"
              fullWidth
              leftIcon={MapPin}
              onClick={() => router.push(`/track?code=${encodeURIComponent(invoice)}`)}
            >
              Lacak Pesanan
            </Button>
          </Card>
        )}
      </section>

      <Footer variant="simple" maxWidth="max-w-2xl" />
    </div>
  );
}

export default function OrderPage() {
  return (
    <ToastProvider>
      <React.Suspense
        fallback={
          <div className="w-full min-h-screen flex items-center justify-center" style={{ background: COLORS.bg }}>
            <Loading label="Memuat..." />
          </div>
        }
      >
        <OrderPageContent />
      </React.Suspense>
    </ToastProvider>
  );
}
