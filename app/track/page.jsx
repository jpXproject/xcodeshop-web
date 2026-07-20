"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { MapPin, PackageSearch, CircleCheck, Clock, Loader2, XCircle, Copy } from "lucide-react";
import { COLORS, FONT_HEADING, FONT_BODY, rupiah } from "@/lib/tokens";
import { getOrderByInvoiceId } from "@/lib/order-service";
import GlobalStyles from "@/components/ui/GlobalStyles";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Card from "@/components/ui/Card";
import SearchBar from "@/components/ui/SearchBar";
import Button from "@/components/ui/Button";
import Loading from "@/components/ui/Loading";
import EmptyState from "@/components/ui/EmptyState";
import { ToastProvider, useToast } from "@/components/ui/Toast";

// ---------------------------------------------------------------------------
// XCodeShop — Lacak Pesanan (with Supabase integration)
// ---------------------------------------------------------------------------

const STATUS_FLOW = [
  { key: "waiting", label: "Menunggu Pembayaran", icon: Clock },
  { key: "paid", label: "Sudah Dibayar", icon: CircleCheck },
  { key: "processing", label: "Sedang Diproses", icon: Loader2 },
  { key: "completed", label: "Selesai", icon: CircleCheck },
];

function StatusTimeline({ status }) {
  if (status === "cancelled") {
    return (
      <div
        className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm"
        style={{ background: "rgba(239,68,68,0.08)", border: `1px solid ${COLORS.danger}`, color: COLORS.danger }}
      >
        <XCircle size={16} />
        Pesanan dibatalkan
      </div>
    );
  }

  const currentIndex = STATUS_FLOW.findIndex((s) => s.key === status);

  return (
    <div className="flex flex-col gap-0">
      {STATUS_FLOW.map((s, i) => {
        const done = i <= currentIndex;
        const isLast = i === STATUS_FLOW.length - 1;
        const Icon = s.icon;
        return (
          <div key={s.key} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                style={{ background: done ? COLORS.primary : COLORS.surface, border: `1px solid ${done ? COLORS.primary : COLORS.border}` }}
              >
                <Icon size={13} style={{ color: done ? COLORS.primaryText : COLORS.textMuted }} />
              </div>
              {!isLast && <div className="w-px flex-1 min-h-[24px]" style={{ background: done ? COLORS.primary : COLORS.border }} />}
            </div>
            <div className="pb-6">
              <p className="text-sm font-medium" style={{ color: done ? COLORS.text : COLORS.textMuted }}>{s.label}</p>
              {i === currentIndex && <p className="text-xs mt-0.5" style={{ color: COLORS.primary }}>Status saat ini</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const codeFromUrl = searchParams.get("code") || "";
  const [code, setCode] = useState(codeFromUrl);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState(null);
  const { showToast } = useToast();

  const handleSearch = async (overrideCode) => {
    const raw = (overrideCode ?? code).trim();
    if (!raw) return;
    setLoading(true);
    setSearched(false);

    try {
      const invoiceCode = raw.toUpperCase();
      const orderData = await getOrderByInvoiceId(invoiceCode);

      if (orderData) {
        // Transform the RPC result to match our display format
        const formattedResult = {
          invoice: orderData.id,
          product: orderData.product_name || "Produk Tidak Diketahui",
          price: orderData.total,
          status: orderData.status,
          createdAt: new Date(orderData.created_at).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          serverLink: null, // Will be implemented when Midtrans integration is complete
        };
        setResult(formattedResult);
        showToast("Pesanan ditemukan", "success");
      } else {
        setResult(null);
        showToast("Pesanan tidak ditemukan. Cek kembali kode invoice kamu.", "error");
      }
    } catch (err) {
      console.error("Error searching order:", err);
      setResult(null);
      showToast("Terjadi kesalahan saat mencari pesanan.", "error");
    } finally {
      setSearched(true);
      setLoading(false);
    }
  };

  // Auto-search when arriving from checkout with ?code=
  useEffect(() => {
    if (codeFromUrl.trim()) {
      setCode(codeFromUrl);
      handleSearch(codeFromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [codeFromUrl]);

  const copyInvoice = () => {
    if (!result) return;
    navigator.clipboard?.writeText(result.invoice);
    showToast("Kode invoice disalin", "success");
  };

  return (
    <div className="w-full min-h-screen" style={{ background: COLORS.bg, color: COLORS.text, fontFamily: FONT_BODY }}>
      <GlobalStyles />
      <Header activePage="track" maxWidth="max-w-4xl" />

      <section className="max-w-xl mx-auto px-4 sm:px-6 pt-14 pb-16">
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: "rgba(226,35,26,0.1)", border: `1px solid rgba(226,35,26,0.35)` }}
          >
            <MapPin size={22} style={{ color: COLORS.primary }} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold" style={{ fontFamily: FONT_HEADING }}>Lacak Pesanan</h1>
          <p className="text-sm mt-2" style={{ color: COLORS.textMuted }}>
            Masukkan kode invoice untuk melihat status pesananmu.
          </p>
        </div>

        <SearchBar
          value={code}
          onChange={setCode}
          onSubmit={handleSearch}
          placeholder="Contoh: XCS-00040 atau email kamu"
        />
        <Button variant="primary" fullWidth className="mt-3" onClick={handleSearch} disabled={loading}>
          {loading ? "Mencari..." : "Cek Status"}
        </Button>

        <p className="text-xs mt-3 text-center" style={{ color: COLORS.textMuted }}>
          Masukkan kode invoice dari email konfirmasi pesananmu
        </p>

        {loading && <div className="mt-8"><Loading label="Mencari pesanan..." block /></div>}

        {!loading && searched && (
          <div className="mt-8">
            {result ? (
              <Card>
                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-sm font-semibold" style={{ fontFamily: FONT_HEADING }}>Detail Pesanan</h2>
                  <button onClick={copyInvoice} className="flex items-center gap-1 text-xs" style={{ color: COLORS.textMuted }}>
                    <Copy size={12} /> {result.invoice}
                  </button>
                </div>
                <p className="text-xs mb-4" style={{ color: COLORS.textMuted }}>Dibuat {result.createdAt}</p>

                <div className="flex items-center justify-between text-sm mb-1">
                  <span style={{ color: COLORS.textMuted }}>Produk</span>
                  <span style={{ color: COLORS.text }}>{result.product}</span>
                </div>
                <div className="flex items-center justify-between text-sm mb-5">
                  <span style={{ color: COLORS.textMuted }}>Total</span>
                  <span className="font-semibold" style={{ color: COLORS.primary }}>{rupiah(result.price)}</span>
                </div>

                <StatusTimeline status={result.status} />

                {result.status === "completed" && result.serverLink && (
                  <Button
                    variant="primary"
                    fullWidth
                    className="mt-2"
                    style={{ background: COLORS.success, color: "#0D2415" }}
                    onClick={() => window.open(result.serverLink, "_blank")}
                  >
                    Buka Link Private Server
                  </Button>
                )}
              </Card>
            ) : (
              <EmptyState
                icon={PackageSearch}
                title="Pesanan tidak ditemukan"
                description="Pastikan kode invoice atau email yang dimasukkan sudah benar."
              />
            )}
          </div>
        )}
      </section>

      <Footer variant="simple" maxWidth="max-w-4xl" />
    </div>
  );
}

export default function TrackOrder() {
  return (
    <ToastProvider>
      <Suspense
        fallback={
          <div className="w-full min-h-screen flex items-center justify-center" style={{ background: COLORS.bg }}>
            <Loading label="Memuat..." />
          </div>
        }
      >
        <TrackOrderContent />
      </Suspense>
    </ToastProvider>
  );
}
