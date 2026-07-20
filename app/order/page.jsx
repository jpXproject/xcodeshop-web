"use client";

import React, { useEffect, useState } from "react";
import { Waves, ChevronLeft, QrCode, Landmark, ShieldCheck, Copy, CircleCheck, MapPin } from "lucide-react";
import { COLORS, FONT_HEADING, rupiah, formatTime } from "@/lib/tokens";
import { supabase } from "@/lib/supabase";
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
// XCodeShop — Halaman Pesan (with Supabase integration)
// Note: intentionally no Roblox password / 2FA backup-code collection.
// See earlier note — that pattern is an account-takeover risk for buyers.
// The "Robux via username" (no-login) method covers the same use case.
// ---------------------------------------------------------------------------

const PAYMENT_METHODS = [
  { id: "qris", label: "QRIS", desc: "GoPay, OVO, Dana, ShopeePay, dan m-banking pendukung QRIS.", fee: 0, icon: QrCode },
  { id: "va", label: "Bank Virtual Account", desc: "Transfer otomatis via Mandiri, BNI, BRI, Permata, dll.", fee: 4000, icon: Landmark },
];

// Utility function to generate next invoice ID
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
      const lastNum = parseInt(lastId.replace("XCS-", ""));
      return `XCS-${String(lastNum + 1).padStart(5, "0")}`;
    }

    return "XCS-00001";
  } catch (err) {
    console.error("Error generating invoice ID:", err);
    // Fallback: generate random invoice
    return `XCS-${String(Math.floor(Math.random() * 99999)).padStart(5, "0")}`;
  }
}

function OrderPageContent() {
  const [step, setStep] = useState(1);
  const [product, setProduct] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [form, setForm] = useState({ username: "", displayName: "", whatsapp: "", email: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [method, setMethod] = useState("qris");
  const [countdown, setCountdown] = useState(59 * 60 + 59);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [invoice, setInvoice] = useState("");
  const [savingOrder, setSavingOrder] = useState(false);
  const { showToast } = useToast();

  // Fetch first featured product for demonstration
  // In production, this could be parameterized
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("id, name, tag, price")
          .eq("featured", true)
          .limit(1);

        if (error) throw error;

        if (data && data.length > 0) {
          setProduct(data[0]);
        } else {
          // Fallback to first product if no featured product
          const { data: fallbackData, error: fallbackError } = await supabase
            .from("products")
            .select("id, name, tag, price")
            .limit(1);

          if (fallbackError) throw fallbackError;
          if (fallbackData && fallbackData.length > 0) {
            setProduct(fallbackData[0]);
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
  }, [showToast]);

  // Generate invoice ID when component mounts
  useEffect(() => {
    generateInvoiceId().then(setInvoice);
  }, []);

  useEffect(() => {
    if (step !== 3) return;
    const t = setInterval(() => setCountdown((c) => (c > 0 ? c - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [step]);

  if (loadingProduct) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center" style={{ background: COLORS.bg }}>
        <Loading label="Memuat produk..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="w-full min-h-screen" style={{ background: COLORS.bg, color: COLORS.text }}>
        <Header maxWidth="max-w-2xl" />
        <section className="max-w-2xl mx-auto px-4 sm:px-6 pt-8 pb-16">
          <Card>
            <p>Gagal memuat produk. Silakan coba lagi nanti.</p>
          </Card>
        </section>
      </div>
    );
  }

  const selectedMethod = PAYMENT_METHODS.find((m) => m.id === method);
  const total = product.price + (selectedMethod?.fee || 0);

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

      // Save order to Supabase
      const { data, error } = await supabase.from("orders").insert([
        {
          id: invoice,
          product_id: product.id,
          username: form.username,
          display_name: form.displayName,
          whatsapp: "+62" + form.whatsapp,
          email: form.email,
          notes: form.notes || null,
          total: total,
          status: "waiting",
          payment_method: method,
        },
      ]);

      if (error) throw error;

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
      setStep(4);
    }, 900);
  };

  const copyInvoice = () => {
    navigator.clipboard?.writeText(invoice);
    showToast("Kode invoice disalin", "success");
  };

  return (
    <div className="w-full min-h-screen" style={{ background: COLORS.bg, color: COLORS.text, fontFamily: "'Inter', sans-serif" }}>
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

        {/* Step 1: product + form */}
        {step === 1 && (
          <>
            <Card className="flex gap-4 mb-6">
              <div
                className="w-16 h-16 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: "rgba(244,180,0,0.08)", border: `1px solid rgba(244,180,0,0.25)` }}
              >
                <Waves size={24} style={{ color: COLORS.primary }} />
              </div>
              <div>
                <Badge variant="default" shape="rounded">{product.tag}</Badge>
                <h1 className="text-base font-medium mt-1.5" style={{ fontFamily: FONT_HEADING }}>{product.name}</h1>
                <p className="text-xs mt-1" style={{ color: COLORS.textMuted }}>Produk dari database Supabase</p>
                <p className="text-base font-semibold mt-1.5" style={{ color: COLORS.primary }}>{rupiah(product.price)}</p>
              </div>
            </Card>

            <Card>
              <h2 className="text-sm font-semibold mb-4" style={{ fontFamily: FONT_HEADING }}>Form Pemesanan</h2>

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
                Pembayaran aman dan otomatis via Midtrans.
              </div>

              <Button variant="primary" fullWidth onClick={goToPayment}>
                Lanjut ke Pembayaran — {rupiah(product.price)}
              </Button>
            </Card>
          </>
        )}

        {/* Step 2: payment method + summary */}
        {step === 2 && (
          <Card>
            <h2 className="text-sm font-semibold mb-4" style={{ fontFamily: FONT_HEADING }}>Ringkasan Pesanan</h2>

            <div className="text-xs mb-5" style={{ color: COLORS.textMuted }}>
              <div className="flex justify-between py-1"><span>Username Roblox</span><span style={{ color: COLORS.text }}>{form.username}</span></div>
              <div className="flex justify-between py-1"><span>WhatsApp</span><span style={{ color: COLORS.text }}>+62{form.whatsapp}</span></div>
              <div className="flex justify-between py-1"><span>Email</span><span style={{ color: COLORS.text }}>{form.email}</span></div>
            </div>

            <h3 className="text-xs font-semibold mb-2" style={{ color: COLORS.text }}>Pilih Metode Pembayaran</h3>
            <div className="flex flex-col gap-2 mb-5">
              {PAYMENT_METHODS.map((m) => {
                const Icon = m.icon;
                const active = method === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id)}
                    className="flex items-start gap-3 text-left rounded-lg p-3 transition-colors"
                    style={{ background: active ? "rgba(244,180,0,0.08)" : COLORS.surface, border: `1px solid ${active ? COLORS.primary : COLORS.border}` }}
                  >
                    <Icon size={18} style={{ color: COLORS.primary }} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium" style={{ color: COLORS.text }}>
                        {m.label} {m.fee > 0 && <span className="text-[11px] font-normal" style={{ color: COLORS.textMuted }}>(+{rupiah(m.fee)})</span>}
                      </p>
                      <p className="text-[11px] mt-0.5" style={{ color: COLORS.textMuted }}>{m.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg p-3 mb-5 text-xs" style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
              <div className="flex justify-between py-1"><span style={{ color: COLORS.textMuted }}>Harga Item</span><span>{rupiah(PRODUCT.price)}</span></div>
              <div className="flex justify-between py-1"><span style={{ color: COLORS.textMuted }}>Biaya Admin</span><span>{rupiah(selectedMethod.fee)}</span></div>
              <div className="flex justify-between py-1.5 mt-1 font-semibold" style={{ borderTop: `1px solid ${COLORS.border}`, color: COLORS.primary }}>
                <span>Total Akhir</span><span>{rupiah(total)}</span>
              </div>
            </div>

            <Button variant="primary" fullWidth onClick={confirmPayment} disabled={savingOrder}>
              {savingOrder ? "Menyimpan pesanan..." : "Lanjutkan"}
            </Button>
          </Card>
        )}

        {/* Step 3: payment instructions */}
        {step === 3 && (
          <Card className="text-center">
            <h2 className="text-sm font-semibold mb-1" style={{ fontFamily: FONT_HEADING }}>Instruksi Pembayaran</h2>
            <p className="text-xs mb-4" style={{ color: COLORS.textMuted }}>Selesaikan sebelum waktu habis agar pesanan segera diproses.</p>

            <Badge variant="danger" className="!inline-flex mb-5 !text-sm !font-semibold !px-4 !py-1.5">
              Batas waktu {formatTime(countdown)}
            </Badge>

            {method === "qris" ? (
              <div className="w-44 h-44 mx-auto rounded-lg flex items-center justify-center mb-4" style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
                <QrCode size={72} style={{ color: COLORS.primary }} />
              </div>
            ) : (
              <div className="rounded-lg p-4 mb-4 text-left text-sm" style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
                <p style={{ color: COLORS.textMuted }}>Nomor Virtual Account</p>
                <p className="font-mono text-base font-semibold mt-1" style={{ color: COLORS.primary }}>8808 1234 5678 9012</p>
              </div>
            )}

            <p className="text-xs mb-1" style={{ color: COLORS.textMuted }}>Total Pembayaran</p>
            <p className="text-xl font-semibold mb-5" style={{ color: COLORS.primary, fontFamily: FONT_HEADING }}>{rupiah(total)}</p>

            {checkingStatus ? (
              <Loading label="Memeriksa status pembayaran..." />
            ) : (
              <>
                <Button variant="primary" fullWidth onClick={checkStatus}>Cek Status Pembayaran</Button>
                <p className="text-[11px] mt-2" style={{ color: COLORS.textMuted }}>Simulasi: klik tombol di atas untuk melanjutkan ke status sukses.</p>
              </>
            )}
          </Card>
        )}

        {/* Step 4: success */}
        {step === 4 && (
          <Card padding="lg" className="text-center">
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(34,197,94,0.1)" }}>
              <CircleCheck size={28} style={{ color: COLORS.success }} />
            </div>
            <h2 className="text-lg font-semibold mb-1" style={{ fontFamily: FONT_HEADING }}>Pesanan Berhasil Diproses!</h2>
            <p className="text-xs mb-5" style={{ color: COLORS.textMuted }}>
              Pembayaran sudah diverifikasi. Invoice sudah dikirim ke {form.email || "email kamu"}.
            </p>

            <div className="rounded-lg p-3 mb-5 flex items-center justify-between" style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
              <span className="font-mono text-sm" style={{ color: COLORS.primary }}>{invoice}</span>
              <button onClick={copyInvoice} className="flex items-center gap-1 text-xs" style={{ color: COLORS.textMuted }}>
                <Copy size={13} /> Salin
              </button>
            </div>

            <Button variant="primary" fullWidth leftIcon={MapPin}>Lacak Pesanan</Button>
          </Card>
        )}
      </section>

      <Footer variant="simple" maxWidth="max-w-2xl" />
    </div>
  );
}

// ToastProvider wraps the page so useToast() works inside OrderPageContent.
export default function OrderPage() {
  return (
    <ToastProvider>
      <OrderPageContent />
    </ToastProvider>
  );
}
