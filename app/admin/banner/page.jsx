"use client";

import React, { useState } from "react";
import { Plus, Trash2, Image as ImageIcon, ArrowUp, ArrowDown } from "lucide-react";
import { COLORS } from "../../../lib/tokens";
import AdminTopbar from "../../../components/admin/AdminTopbar";
import Card from "../../../components/ui/Card";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Modal from "../../../components/ui/Modal";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";
import EmptyState from "../../../components/ui/EmptyState";
import ImageUploader from "../../../components/admin/ImageUploader";
import { useToast } from "../../../components/ui/Toast";

const INITIAL_BANNERS = [
  { id: 1, title: "Promo Boost Peruntungan", imageUrl: "", active: true, sort: 1 },
  { id: 2, title: "Top Up Robux Diskon", imageUrl: "", active: false, sort: 2 },
];

export default function AdminBannerPage() {
  const [banners, setBanners] = useState(INITIAL_BANNERS);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: "", imageUrl: "" });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { showToast } = useToast();

  const sorted = [...banners].sort((a, b) => a.sort - b.sort);

  const addBanner = () => {
    if (!form.title.trim()) {
      showToast("Judul banner wajib diisi", "error");
      return;
    }
    setBanners((prev) => [...prev, { id: Date.now(), title: form.title, imageUrl: form.imageUrl, active: true, sort: prev.length + 1 }]);
    showToast("Banner ditambahkan", "success");
    setForm({ title: "", imageUrl: "" });
    setModalOpen(false);
  };

  const toggleActive = (id) => setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b)));

  const move = (id, dir) => {
    setBanners((prev) => {
      const list = [...prev].sort((a, b) => a.sort - b.sort);
      const idx = list.findIndex((b) => b.id === id);
      const swapIdx = dir === "up" ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= list.length) return prev;
      [list[idx].sort, list[swapIdx].sort] = [list[swapIdx].sort, list[idx].sort];
      return list;
    });
  };

  const remove = (id) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
    showToast("Banner dihapus", "success");
    setDeleteTarget(null);
  };

  return (
    <>
      <AdminTopbar
        title="Banner"
        description="Kelola hero banner homepage"
        action={<Button variant="primary" leftIcon={Plus} onClick={() => setModalOpen(true)}>Tambah Banner</Button>}
      />

      <div className="p-6 sm:p-8">
        {sorted.length === 0 ? (
          <EmptyState icon={ImageIcon} title="Belum ada banner" description="Tambahkan banner pertama untuk homepage." />
        ) : (
          <div className="flex flex-col gap-3">
            {sorted.map((b, i) => (
              <Card key={b.id} className="flex items-center gap-4">
                <div
                  className="w-20 h-12 rounded-md flex items-center justify-center shrink-0 overflow-hidden"
                  style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}
                >
                  {b.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={b.imageUrl} alt={b.title} className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon size={18} style={{ color: COLORS.textMuted }} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{b.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: COLORS.textMuted }}>Urutan #{b.sort}</p>
                </div>
                <button onClick={() => toggleActive(b.id)}>
                  <Badge variant={b.active ? "success" : "muted"}>{b.active ? "Aktif" : "Nonaktif"}</Badge>
                </button>
                <div className="flex flex-col gap-1">
                  <button onClick={() => move(b.id, "up")} disabled={i === 0} className="disabled:opacity-30">
                    <ArrowUp size={14} style={{ color: COLORS.textMuted }} />
                  </button>
                  <button onClick={() => move(b.id, "down")} disabled={i === sorted.length - 1} className="disabled:opacity-30">
                    <ArrowDown size={14} style={{ color: COLORS.textMuted }} />
                  </button>
                </div>
                <button onClick={() => setDeleteTarget(b)} aria-label="Hapus banner">
                  <Trash2 size={15} style={{ color: COLORS.danger }} />
                </button>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Tambah Banner" maxWidth="30rem">
        <Input label="Judul Banner" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />

        <div className="space-y-3">
          <label className="text-xs font-medium mb-1.5 block" style={{ color: COLORS.text }}>
            Gambar Banner
          </label>
          <ImageUploader
            bucket="headers"
            folder="banners"
            maxSize={10}
            onUploadSuccess={({ url }) => setForm({ ...form, imageUrl: url })}
          />
          {form.imageUrl && (
            <div className="flex items-center gap-3 p-2 rounded-lg" style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
              <img src={form.imageUrl} alt="Preview" className="h-12 object-cover rounded" />
              <div className="flex-1">
                <p className="text-xs" style={{ color: COLORS.textMuted }}>Gambar sudah dipilih</p>
              </div>
              <button onClick={() => setForm({ ...form, imageUrl: "" })} className="text-xs" style={{ color: COLORS.danger }}>
                Hapus
              </button>
            </div>
          )}
        </div>

        <div className="flex gap-2 mt-4">
          <Button variant="outline" fullWidth onClick={() => setModalOpen(false)}>Batal</Button>
          <Button variant="primary" fullWidth onClick={addBanner}>Tambah</Button>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && remove(deleteTarget.id)}
        title="Hapus banner?"
        description={deleteTarget ? `"${deleteTarget.title}" akan dihapus.` : ""}
        confirmLabel="Hapus"
        danger
      />
    </>
  );
}
