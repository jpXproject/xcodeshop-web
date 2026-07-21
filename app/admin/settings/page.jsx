"use client";

import React, { useState, useEffect } from "react";
import { COLORS, FONT_HEADING } from "../../../lib/tokens";
import { fetchSettings, saveSettings } from "../../../lib/admin-settings-service";
import AdminTopbar from "../../../components/admin/AdminTopbar";
import Card from "../../../components/ui/Card";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import ImageUploader from "../../../components/admin/ImageUploader";
import { useToast } from "../../../components/ui/Toast";

const PAYMENT_OPTIONS = [
  { id: "qris", label: "QRIS" },
  { id: "dana", label: "Dana" },
  { id: "ovo", label: "OVO" },
  { id: "gopay", label: "GoPay" },
  { id: "shopeepay", label: "ShopeePay" },
  { id: "bank_transfer", label: "Bank Transfer" },
];

const SOCIAL_FIELDS = [
  { key: "whatsapp", label: "WhatsApp", placeholder: "6281234567890", prefix: "+" },
  { key: "discord", label: "Discord", placeholder: "Link invite Discord" },
  { key: "telegram", label: "Telegram", placeholder: "@username" },
  { key: "instagram", label: "Instagram", placeholder: "@xcodeshop" },
  { key: "tiktok", label: "TikTok", placeholder: "@xcodeshop" },
  { key: "youtube", label: "YouTube", placeholder: "Link channel YouTube" },
  { key: "facebook", label: "Facebook", placeholder: "Link Facebook" },
];

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    site_name: "XCodeShop",
    logo_url: "",
    favicon_url: "",
    header_image_url: "",
    whatsapp: "",
    discord: "",
    email: "",
    instagram: "",
    tiktok: "",
    youtube: "",
    facebook: "",
    telegram: "",
    footer_text: "",
    active_payments: ["qris", "gopay", "dana"],
  });
  const { showToast } = useToast();

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    setLoading(true);
    try {
      const data = await fetchSettings();
      setSettings({
        site_name: data?.site_name || "XCodeShop",
        logo_url: data?.logo_url || "",
        favicon_url: data?.favicon_url || "",
        header_image_url: data?.header_image_url || "",
        whatsapp: data?.whatsapp || "",
        discord: data?.discord || "",
        email: data?.email || "",
        instagram: data?.instagram || "",
        tiktok: data?.tiktok || "",
        youtube: data?.youtube || "",
        facebook: data?.facebook || "",
        telegram: data?.telegram || "",
        footer_text: data?.footer_text || "",
        active_payments: data?.active_payments || ["qris", "gopay", "dana"],
      });
    } catch (err) {
      console.error(err);
      showToast("Gagal memuat pengaturan", "error");
    } finally {
      setLoading(false);
    }
  }

  const update = (key, value) => setSettings((prev) => ({ ...prev, [key]: value }));

  const togglePayment = (method) => {
    setSettings((prev) => ({
      ...prev,
      active_payments: prev.active_payments.includes(method)
        ? prev.active_payments.filter((m) => m !== method)
        : [...prev.active_payments, method],
    }));
  };

  async function handleSave() {
    setSaving(true);
    try {
      await saveSettings(settings);
      showToast("Pengaturan berhasil disimpan", "success");
    } catch (err) {
      console.error(err);
      showToast(err.message || "Gagal menyimpan pengaturan", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <AdminTopbar
        title="Settings"
        description="Konfigurasi umum website"
        action={
          <Button variant="primary" onClick={handleSave} disabled={saving || loading}>
            {saving ? "Menyimpan..." : "Simpan Perubahan"}
          </Button>
        }
      />

      <div className="p-6 sm:p-8 max-w-2xl flex flex-col gap-6">
        <Card>
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: FONT_HEADING }}>
            <span style={{ color: COLORS.primary }}>🎨</span> Identitas Website
          </h2>
          <Input
            label="Nama Website"
            value={settings.site_name}
            onChange={(e) => update("site_name", e.target.value)}
            disabled={loading}
          />
          <div className="space-y-3">
            <label className="text-xs font-medium mb-1.5 block" style={{ color: COLORS.text }}>
              Logo Website
            </label>
            <ImageUploader
              bucket="products"
              folder="logo"
              maxSize={2}
              onUploadSuccess={({ url }) => update("logo_url", url)}
            />
            {settings.logo_url && (
              <div className="flex items-center gap-3 p-2 rounded-lg" style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
                <img src={settings.logo_url} alt="Logo" className="w-10 h-10 object-contain rounded" />
                <div className="flex-1">
                  <p className="text-xs" style={{ color: COLORS.textMuted }}>Logo sudah diupload</p>
                </div>
                <button
                  onClick={() => update("logo_url", "")}
                  className="text-xs"
                  style={{ color: COLORS.danger }}
                >
                  Hapus
                </button>
              </div>
            )}
          </div>
        </Card>

        <Card>
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: FONT_HEADING }}>
            <span style={{ color: COLORS.primary }}>🖼️</span> Header Homepage
          </h2>
          <p className="text-xs mb-3" style={{ color: COLORS.textMuted }}>
            Gambar banner utama yang muncul di homepage (rekomenasi 1920x600px)
          </p>
          <ImageUploader
            bucket="headers"
            folder="homepage"
            maxSize={10}
            onUploadSuccess={({ url }) => update("header_image_url", url)}
          />
          {settings.header_image_url && (
            <div className="flex items-center gap-3 p-2 rounded-lg mt-3" style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
              <img src={settings.header_image_url} alt="Header" className="h-16 object-cover rounded" />
              <div className="flex-1">
                <p className="text-xs" style={{ color: COLORS.textMuted }}>Header sudah diupload</p>
              </div>
              <button
                onClick={() => update("header_image_url", "")}
                className="text-xs"
                style={{ color: COLORS.danger }}
              >
                Hapus
              </button>
            </div>
          )}
        </Card>

        <Card>
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: FONT_HEADING }}>
            <span style={{ color: COLORS.primary }}>📧</span> Kontak & Sosial Media
          </h2>
          <Input
            label="Email"
            type="email"
            value={settings.email}
            onChange={(e) => update("email", e.target.value)}
            disabled={loading}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SOCIAL_FIELDS.map((field) => (
              <Input
                key={field.key}
                label={field.label}
                prefix={field.prefix}
                placeholder={field.placeholder}
                value={settings[field.key]}
                onChange={(e) => update(field.key, e.target.value)}
                disabled={loading}
              />
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: FONT_HEADING }}>
            <span style={{ color: COLORS.primary }}>📝</span> Footer
          </h2>
          <Input
            label="Teks Footer"
            multiline
            rows={2}
            value={settings.footer_text}
            onChange={(e) => update("footer_text", e.target.value)}
            disabled={loading}
          />
        </Card>

        <Card>
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: FONT_HEADING }}>
            <span style={{ color: COLORS.primary }}>💳</span> Metode Pembayaran Aktif
          </h2>
          <div className="flex flex-wrap gap-2">
            {PAYMENT_OPTIONS.map((method) => {
              const active = settings.active_payments.includes(method.id);
              return (
                <button
                  key={method.id}
                  onClick={() => togglePayment(method.id)}
                  className="text-xs font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 hover:scale-105"
                  style={{
                    background: active ? COLORS.primary : COLORS.surface,
                    color: active ? COLORS.primaryText : COLORS.textMuted,
                    border: `1px solid ${active ? COLORS.primary : COLORS.border}`,
                    boxShadow: active ? "0 0 10px rgba(226,35,26,0.3)" : "none",
                  }}
                >
                  {method.label}
                </button>
              );
            })}
          </div>
        </Card>
      </div>
    </>
  );
}
