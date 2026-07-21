"use client";

import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, RefreshCw } from "lucide-react";
import { COLORS } from "../../../lib/tokens";
import {
  fetchCategoriesAdmin,
  createCategory,
  updateCategory,
  deleteCategory,
  countProductsByCategory,
} from "../../../lib/admin-categories-service";
import AdminTopbar from "../../../components/admin/AdminTopbar";
import DataTable from "../../../components/admin/DataTable";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Modal from "../../../components/ui/Modal";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";
import { Skeleton } from "../../../components/ui/Skeleton";
import { useToast } from "../../../components/ui/Toast";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [counts, setCounts] = useState(new Map());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", slug: "" });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { showToast } = useToast();

  async function load() {
    setLoading(true);
    try {
      const [cats, productCounts] = await Promise.all([
        fetchCategoriesAdmin(),
        countProductsByCategory(),
      ]);
      setCategories(cats);
      setCounts(productCounts);
    } catch (err) {
      showToast(err.message || "Gagal memuat kategori", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openCreate() {
    setEditing(null);
    setForm({ name: "", slug: "" });
    setModalOpen(true);
  }

  function openEdit(cat) {
    setEditing(cat);
    setForm({ name: cat.name, slug: cat.slug || "" });
    setModalOpen(true);
  }

  async function save() {
    if (!form.name.trim()) {
      showToast("Nama kategori wajib diisi", "error");
      return;
    }
    setSaving(true);
    try {
      if (editing) {
        const updated = await updateCategory(editing.id, form);
        setCategories((prev) => prev.map((c) => (c.id === editing.id ? { ...c, ...updated } : c)));
        showToast("Kategori diperbarui", "success");
      } else {
        const created = await createCategory(form);
        setCategories((prev) => [...prev, created]);
        showToast("Kategori ditambahkan", "success");
      }
      setModalOpen(false);
    } catch (err) {
      showToast(err.message || "Gagal menyimpan kategori", "error");
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!deleteTarget) return;
    const id = deleteTarget.id;
    const previous = categories;
    setCategories((prev) => prev.filter((c) => c.id !== id));
    setDeleteTarget(null);
    try {
      await deleteCategory(id);
      showToast("Kategori dihapus", "success");
    } catch (err) {
      setCategories(previous);
      showToast(err.message || "Gagal menghapus kategori", "error");
    }
  }

  return (
    <>
      <AdminTopbar
        title="Categories"
        description={`Kelola kategori produk (${categories.length} kategori)`}
        action={
          <div className="flex gap-2">
            <Button variant="outline" leftIcon={RefreshCw} onClick={load} disabled={loading}>
              Refresh
            </Button>
            <Button variant="primary" leftIcon={Plus} onClick={openCreate} disabled={loading}>
              Tambah Kategori
            </Button>
          </div>
        }
      />

      <div className="p-6 sm:p-8">
        <Card padding="none">
          {loading ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <Skeleton width="25%" height="0.9rem" />
                  <Skeleton width="20%" height="0.9rem" />
                  <Skeleton width="15%" height="0.9rem" />
                </div>
              ))}
            </div>
          ) : (
            <DataTable
              emptyLabel="Belum ada kategori."
              columns={[
                { key: "name", label: "Nama" },
                {
                  key: "slug",
                  label: "Slug",
                  render: (r) => <code style={{ color: COLORS.textMuted, fontSize: "0.75rem" }}>{r.slug}</code>,
                },
                {
                  key: "productCount",
                  label: "Jumlah Produk",
                  render: (r) => <span style={{ color: COLORS.textMuted }}>{counts.get(r.id) || 0}</span>,
                },
                {
                  key: "actions",
                  label: "",
                  render: (r) => (
                    <div className="flex items-center gap-3">
                      <button onClick={() => openEdit(r)} aria-label="Edit kategori">
                        <Pencil size={15} style={{ color: COLORS.textMuted }} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(r)}
                        aria-label="Hapus kategori"
                      >
                        <Trash2 size={15} style={{ color: COLORS.danger }} />
                      </button>
                    </div>
                  ),
                },
              ]}
              rows={categories}
            />
          )}
        </Card>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => !saving && setModalOpen(false)}
        title={editing ? "Edit Kategori" : "Tambah Kategori"}
        maxWidth="24rem"
      >
        <Input
          label="Nama Kategori"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Contoh: Robux"
          disabled={saving}
        />
        <Input
          label="Slug"
          hint="Kosongkan untuk dibuat otomatis dari nama"
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          placeholder="robux"
          disabled={saving}
        />
        <div className="flex gap-2">
          <Button
            variant="outline"
            fullWidth
            onClick={() => setModalOpen(false)}
            disabled={saving}
          >
            Batal
          </Button>
          <Button variant="primary" fullWidth onClick={save} disabled={saving}>
            {saving ? "Menyimpan..." : editing ? "Simpan" : "Tambah"}
          </Button>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={remove}
        title="Hapus kategori?"
        description={
          deleteTarget
            ? `"${deleteTarget.name}" akan dihapus. Produk dalam kategori ini tidak akan terhapus, tapi kehilangan kategorisasi.`
            : ""
        }
        confirmLabel="Hapus"
        danger
      />
    </>
  );
}
