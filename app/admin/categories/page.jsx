"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { COLORS } from "../../../lib/tokens";
import AdminTopbar from "../../../components/admin/AdminTopbar";
import DataTable from "../../../components/admin/DataTable";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Modal from "../../../components/ui/Modal";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";
import { useToast } from "../../../components/ui/Toast";

const INITIAL_CATEGORIES = [
  { id: 1, name: "Fish It", slug: "fish-it", productCount: 9 },
  { id: 2, name: "Top Up", slug: "top-up", productCount: 3 },
];

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", slug: "" });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { showToast } = useToast();

  const openCreate = () => {
    setEditing(null);
    setForm({ name: "", slug: "" });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({ name: cat.name, slug: cat.slug });
    setModalOpen(true);
  };

  const save = () => {
    if (!form.name.trim()) {
      showToast("Nama kategori wajib diisi", "error");
      return;
    }
    const slug = form.slug.trim() || form.name.toLowerCase().replace(/\s+/g, "-");
    if (editing) {
      setCategories((prev) => prev.map((c) => (c.id === editing.id ? { ...c, name: form.name, slug } : c)));
      showToast("Kategori diperbarui", "success");
    } else {
      setCategories((prev) => [...prev, { id: Date.now(), name: form.name, slug, productCount: 0 }]);
      showToast("Kategori ditambahkan", "success");
    }
    setModalOpen(false);
  };

  const remove = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast("Kategori dihapus", "success");
    setDeleteTarget(null);
  };

  return (
    <>
      <AdminTopbar
        title="Categories"
        description="Kelola kategori produk"
        action={<Button variant="primary" leftIcon={Plus} onClick={openCreate}>Tambah Kategori</Button>}
      />

      <div className="p-6 sm:p-8">
        <Card padding="none">
          <DataTable
            emptyLabel="Belum ada kategori."
            columns={[
              { key: "name", label: "Nama" },
              { key: "slug", label: "Slug" },
              { key: "productCount", label: "Jumlah Produk" },
              {
                key: "actions",
                label: "",
                render: (r) => (
                  <div className="flex items-center gap-3">
                    <button onClick={() => openEdit(r)} aria-label="Edit kategori">
                      <Pencil size={15} style={{ color: COLORS.textMuted }} />
                    </button>
                    <button onClick={() => setDeleteTarget(r)} aria-label="Hapus kategori">
                      <Trash2 size={15} style={{ color: COLORS.danger }} />
                    </button>
                  </div>
                ),
              },
            ]}
            rows={categories}
          />
        </Card>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Kategori" : "Tambah Kategori"} maxWidth="24rem">
        <Input label="Nama Kategori" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input label="Slug" hint="Kosongkan untuk dibuat otomatis dari nama" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
        <div className="flex gap-2">
          <Button variant="outline" fullWidth onClick={() => setModalOpen(false)}>Batal</Button>
          <Button variant="primary" fullWidth onClick={save}>{editing ? "Simpan" : "Tambah"}</Button>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && remove(deleteTarget.id)}
        title="Hapus kategori?"
        description={deleteTarget ? `"${deleteTarget.name}" akan dihapus.` : ""}
        confirmLabel="Hapus"
        danger
      />
    </>
  );
}
