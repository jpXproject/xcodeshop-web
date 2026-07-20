"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { COLORS } from "../../../lib/tokens";
import AdminTopbar from "../../../components/admin/AdminTopbar";
import DataTable from "../../../components/admin/DataTable";
import Card from "../../../components/ui/Card";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Modal from "../../../components/ui/Modal";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";
import { useToast } from "../../../components/ui/Toast";

const INITIAL_COUPONS = [
  { id: 1, code: "FISHIT10", type: "percent", value: 10, active: true, expiresAt: "31 Jul 2026" },
  { id: 2, code: "HEMAT5K", type: "flat", value: 5000, active: true, expiresAt: "15 Agu 2026" },
];

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ code: "", type: "percent", value: "", expiresAt: "" });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { showToast } = useToast();

  const addCoupon = () => {
    if (!form.code.trim() || !form.value) {
      showToast("Kode dan nilai kupon wajib diisi", "error");
      return;
    }
    setCoupons((prev) => [
      ...prev,
      { id: Date.now(), code: form.code.toUpperCase(), type: form.type, value: Number(form.value), active: true, expiresAt: form.expiresAt || "-" },
    ]);
    showToast("Kupon ditambahkan", "success");
    setForm({ code: "", type: "percent", value: "", expiresAt: "" });
    setModalOpen(false);
  };

  const toggleActive = (id) => setCoupons((prev) => prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c)));

  const remove = (id) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    showToast("Kupon dihapus", "success");
    setDeleteTarget(null);
  };

  return (
    <>
      <AdminTopbar
        title="Coupons"
        description="Kelola kode diskon"
        action={<Button variant="primary" leftIcon={Plus} onClick={() => setModalOpen(true)}>Tambah Kupon</Button>}
      />

      <div className="p-6 sm:p-8">
        <Card padding="none">
          <DataTable
            emptyLabel="Belum ada kupon."
            columns={[
              { key: "code", label: "Kode", render: (r) => <span className="font-mono font-semibold" style={{ color: COLORS.primary }}>{r.code}</span> },
              { key: "value", label: "Diskon", render: (r) => (r.type === "percent" ? `${r.value}%` : `Rp ${r.value.toLocaleString("id-ID")}`) },
              { key: "expiresAt", label: "Berlaku Sampai" },
              {
                key: "active",
                label: "Status",
                render: (r) => (
                  <button onClick={() => toggleActive(r.id)}>
                    <Badge variant={r.active ? "success" : "muted"}>{r.active ? "Aktif" : "Nonaktif"}</Badge>
                  </button>
                ),
              },
              {
                key: "actions",
                label: "",
                render: (r) => (
                  <button onClick={() => setDeleteTarget(r)} aria-label="Hapus kupon">
                    <Trash2 size={15} style={{ color: COLORS.danger }} />
                  </button>
                ),
              },
            ]}
            rows={coupons}
          />
        </Card>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Tambah Kupon" maxWidth="24rem">
        <Input label="Kode Kupon" required placeholder="Contoh: FISHIT10" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
        <label className="block mb-4">
          <span className="text-xs font-medium mb-1.5 block" style={{ color: COLORS.text }}>Tipe Diskon</span>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="w-full rounded-lg px-3 py-2.5 text-sm outline-none"
            style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, color: COLORS.text }}
          >
            <option value="percent">Persentase (%)</option>
            <option value="flat">Nominal Tetap (Rp)</option>
          </select>
        </label>
        <Input label="Nilai" required type="number" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} />
        <Input label="Berlaku Sampai" placeholder="31 Des 2026" value={form.expiresAt} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} />
        <div className="flex gap-2">
          <Button variant="outline" fullWidth onClick={() => setModalOpen(false)}>Batal</Button>
          <Button variant="primary" fullWidth onClick={addCoupon}>Tambah</Button>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && remove(deleteTarget.id)}
        title="Hapus kupon?"
        description={deleteTarget ? `Kode "${deleteTarget.code}" akan dihapus.` : ""}
        confirmLabel="Hapus"
        danger
      />
    </>
  );
}
