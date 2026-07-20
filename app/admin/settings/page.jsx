"use client";

import React, { useState } from "react";
import { COLORS, FONT_HEADING } from "../../../lib/tokens";
import AdminTopbar from "../../../components/admin/AdminTopbar";
import Card from "../../../components/ui/Card";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { useToast } from "../../../components/ui/Toast";

const PAYMENT_OPTIONS = ["QRIS", "Dana", "OVO", "GoPay", "ShopeePay", "Bank Transfer"];

const INITIAL_SETTINGS = {
  siteName: "XCodeShop",
  logoUrl: "",
  faviconUrl: "",
  whatsapp: "6281234567890",
  discord: "",
  email: "support@xcodeshop.com",
  footerText: "Toko item dan top up Roblox Fish It yang aman dan cepat untuk pemain di Indonesia.",
  instagram: "",
  tiktok: "",
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [activePayments, setActivePayments] = useState(["QRIS", "GoPay", "Dana"]);
  const { showToast } = useToast();

  const update = (key, value) => setSettings((prev) => ({ ...prev, [key]: value }));

  const togglePayment = (method) => {
    setActivePayments((prev) => (prev.includes(method) ? prev.filter((m) => m !== method) : [...prev, method]));
  };

  const save = () => {
    // TODO: simpan ke tabel `settings` di Supabase saat integrasi backend.
    showToast("Pengaturan berhasil disimpan", "success");
  };

  return (
    <>
      <AdminTopbar title="Settings" description="Konfigurasi umum website" action={<Button variant="primary" onClick={save}>Simpan Perubahan</Button>} />

      <div className="p-6 sm:p-8 max-w-2xl flex flex-col gap-6">
        <Card>
          <h2 className="text-sm font-semibold mb-4" style={{ fontFamily: FONT_HEADING }}>Informasi Website</h2>
          <Input label="Nama Website" value={settings.siteName} onChange={(e) => update("siteName", e.target.value)} />
          <Input label="URL Logo" hint="Upload logo langsung menyusul di tahap Supabase Storage" value={settings.logoUrl} onChange={(e) => update("logoUrl", e.target.value)} />
          <Input label="URL Favicon" value={settings.faviconUrl} onChange={(e) => update("faviconUrl", e.target.value)} />
        </Card>

        <Card>
          <h2 className="text-sm font-semibold mb-4" style={{ fontFamily: FONT_HEADING }}>Kontak</h2>
          <Input label="Nomor WhatsApp" prefix="+" value={settings.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} />
          <Input label="Discord" placeholder="Link invite Discord" value={settings.discord} onChange={(e) => update("discord", e.target.value)} />
          <Input label="Email" value={settings.email} onChange={(e) => update("email", e.target.value)} />
        </Card>

        <Card>
          <h2 className="text-sm font-semibold mb-4" style={{ fontFamily: FONT_HEADING }}>Footer & Sosial Media</h2>
          <Input label="Teks Footer" multiline rows={2} value={settings.footerText} onChange={(e) => update("footerText", e.target.value)} />
          <Input label="Instagram" placeholder="@xcodeshop" value={settings.instagram} onChange={(e) => update("instagram", e.target.value)} />
          <Input label="TikTok" placeholder="@xcodeshop" value={settings.tiktok} onChange={(e) => update("tiktok", e.target.value)} />
        </Card>

        <Card>
          <h2 className="text-sm font-semibold mb-4" style={{ fontFamily: FONT_HEADING }}>Metode Pembayaran Aktif</h2>
          <div className="flex flex-wrap gap-2">
            {PAYMENT_OPTIONS.map((method) => {
              const active = activePayments.includes(method);
              return (
                <button
                  key={method}
                  onClick={() => togglePayment(method)}
                  className="text-xs font-medium px-3.5 py-1.5 rounded-full transition-colors"
                  style={{
                    background: active ? COLORS.primary : COLORS.surface,
                    color: active ? COLORS.primaryText : COLORS.textMuted,
                    border: `1px solid ${active ? COLORS.primary : COLORS.border}`,
                  }}
                >
                  {method}
                </button>
              );
            })}
          </div>
        </Card>
      </div>
    </>
  );
}
