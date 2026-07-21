"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Plus, Pencil, Trash2, RefreshCw } from "lucide-react";
import { COLORS, rupiah } from "../../../lib/tokens";
import {
  fetchProducts,
  fetchCategories,
  createProduct,
  updateProduct,
  toggleProductActive,
  deleteProduct,
} from "../../../lib/admin-product-service";
import AdminTopbar from "../../../components/admin/AdminTopbar";
import DataTable from "../../../components/admin/DataTable";
import Card from "../../../components/ui/Card";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Modal from "../../../components/ui/Modal";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";
import SearchBar from "../../../components/ui/SearchBar";
import { Skeleton } from "../../../components/ui/Skeleton";
import { useToast } from "../../../components/ui/Toast";

const STOCK_OPTIONS = [
  { value: "ready", label: "Tersedia" },
  { value: "limited", label: "Terbatas" },
  { value: "habis", label: "Habis" },
];

const initialForm = {
  name: "",
  category_id: "",
  price: "",
  stock: "ready",
  featured: false,
  is_active: true,
  glyph: "📦",
  image_url: "",
};

const selectStyle = {
  background: COLORS.surface,
  border: `1px solid ${COLORS.border}`,
  color: COLORS.text,
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { showToast } = useToast();

  // Load on mount
  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    setLoading(true);
    try {
      const [prods, cats] = await Promise.all([fetchProducts(), fetchCategories()]);
      setProducts(prods);
      setCategories(cats);
      if (cats.length > 0 && !form.category_id) {
        setForm((f) => ({ ...f, category_id: cats[0].id }));
      }
    } catch (err) {
      console.error(err);
      showToast(err.message || "Gagal memuat data", "error");
    } finally {
      setLoading(false);
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      const catName = p.categories?.name?.toLowerCase() || "";
      return (
        p.name?.toLowerCase().includes(q) ||
        p.tag?.toLowerCase().includes(q) ||
        catName.includes(q)
      );
    });
  }, [products, query]);

  function openCreate() {
    setEditing(null);
    setForm({
      ...initialForm,
      category_id: categories[0]?.id ?? "",
    });
    setModalOpen(true);
  }

  function openEdit(product) {
    setEditing(product);
    setForm({
      name: product.name || "",
      category_id: product.category_id ?? "",
      price: String(product.price ?? ""),
      stock: product.stock || "ready",
      featured: !!product.featured,
      is_active: product.is_active !== false,
      glyph: product.glyph || "📦",
      image_url: product.image_url || "",
    });
    setModalOpen(true);
  }

  async function saveProduct() {
    if (!form.name.trim()) {
      showToast("Nama produk wajib diisi", "error");
      return;
    }
    if (!form.price || Number(form.price) <= 0) {
      showToast("Harga harus lebih dari 0", "error");
      return;
    }
    if (!form.category_id) {
      showToast("Kategori wajib dipilih", "error");
      return;
    }

    setSaving(true);
    try {
      // Auto-derive `tag` from chosen category name
      const cat = categories.find((c) => c.id === Number(form.category_id));
      const payload = {
        name: form.name.trim(),
        category_id: Number(form.category_id),
        tag: cat?.name || null,
        price: Number(form.price),
        stock: form.stock,
        featured: form.featured,
        is_active: form.is_active,
        glyph: form.glyph || "📦",
        image_url: form.image_url || null,
      };

      if (editing) {
        const updated = await updateProduct(editing.id, payload);
        setProducts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...updated } : p)));
        showToast("Produk berhasil diperbarui", "success");
      } else {
        const created = await createProduct(payload);
        setProducts((prev) => [created, ...prev]);
        showToast("Produk baru berhasil ditambahkan", "success");
      }
      setModalOpen(false);
    } catch (err) {
      console.error(err);
      showToast(err.message || "Gagal menyimpan produk", "error");
    } finally {
      setSaving(false);
    }
  }

  async function onToggleActive(product) {
    // Optimistic update
    const previous = product.is_active;
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, is_active: !previous } : p))
    );
    try {
      await toggleProductActive(product.id, previous);
    } catch (err) {
      // Rollback
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, is_active: previous } : p))
      );
      showToast(err.message || "Gagal mengubah status produk", "error");
    }
  }

  async function onDelete() {
    if (!deleteTarget) return;
    const id = deleteTarget.id;
    const previous = products;
    // Optimistic remove
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setDeleteTarget(null);
    try {
      await deleteProduct(id);
      showToast("Produk dihapus", "success");
    } catch (err) {
      // Rollback
      setProducts(previous);
      showToast(err.message || "Gagal menghapus produk", "error");
    }
  }

  const categoryName = (p) => p.categories?.name || p.tag || "—";

  return (
    <>
      <AdminTopbar
        title="Products"
        description={`Kelola item, harga, dan stok (${products.length} produk)`}
        action={
          <div className="flex gap-2">
            <Button
              variant="outline"
              leftIcon={RefreshCw}
              onClick={loadAll}
              disabled={loading}
            >
              Refresh
            </Button>
            <Button variant="primary" leftIcon={Plus} onClick={openCreate} disabled={loading}>
              Tambah Produk
            </Button>
          </div>
        }
      />

      <div className="p-6 sm:p-8">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Cari produk, kategori, atau tag..."
          loading={loading}
          className="mb-4 max-w-sm"
        />

        <Card padding="none">
          {loading ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <Skeleton width="35%" height="0.9rem" />
                  <Skeleton width="15%" height="0.9rem" />
                  <Skeleton width="12%" height="0.9rem" />
                  <Skeleton width="10%" height="0.9rem" />
                </div>
              ))}
            </div>
          ) : (
            <DataTable
              emptyLabel="Belum ada produk. Tambahkan produk pertama kamu."
              columns={[
                { key: "name", label: "Nama Produk" },
                {
                  key: "category",
                  label: "Kategori",
                  render: (r) => <span style={{ color: COLORS.textMuted }}>{categoryName(r)}</span>,
                },
                { key: "price", label: "Harga", render: (r) => rupiah(r.price) },
                {
                  key: "stock",
                  label: "Stok",
                  render: (r) => (
                    <Badge
                      variant={
                        r.stock === "ready"
                          ? "success"
                          : r.stock === "limited"
                          ? "default"
                          : "danger"
                      }
                    >
                      {r.stock === "ready"
                        ? "Tersedia"
                        : r.stock === "limited"
                        ? "Terbatas"
                        : "Habis"}
                    </Badge>
                  ),
                },
                {
                  key: "featured",
                  label: "Unggulan",
                  render: (r) =>
                    r.featured ? (
                      <Badge variant="primary" bold>
                        YA
                      </Badge>
                    ) : (
                      <span style={{ color: COLORS.textMuted }}>—</span>
                    ),
                },
                {
                  key: "is_active",
                  label: "Status",
                  render: (r) => (
                    <button
                      onClick={() => onToggleActive(r)}
                      aria-label="Toggle status aktif"
                    >
                      <Badge variant={r.is_active ? "success" : "muted"} dot>
                        {r.is_active ? "Aktif" : "Nonaktif"}
                      </Badge>
                    </button>
                  ),
                },
                {
                  key: "actions",
                  label: "",
                  render: (r) => (
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => openEdit(r)}
                        aria-label="Edit produk"
                      >
                        <Pencil size={15} style={{ color: COLORS.textMuted }} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(r)}
                        aria-label="Hapus produk"
                      >
                        <Trash2 size={15} style={{ color: COLORS.danger }} />
                      </button>
                    </div>
                  ),
                },
              ]}
              rows={filtered}
            />
          )}
        </Card>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => !saving && setModalOpen(false)}
        title={editing ? "Edit Produk" : "Tambah Produk"}
        maxWidth="30rem"
      >
        <Input
          label="Nama Produk"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Contoh: Ability Spin x10"
          disabled={saving}
        />

        <label className="block mb-4">
          <span className="text-xs font-medium mb-1.5 block" style={{ color: COLORS.text }}>
            Kategori <span style={{ color: COLORS.danger }}>*</span>
          </span>
          <select
            value={form.category_id}
            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
            disabled={saving || categories.length === 0}
            className="w-full rounded-lg px-3 py-2.5 text-sm outline-none disabled:opacity-50"
            style={selectStyle}
          >
            {categories.length === 0 ? (
              <option value="">Memuat kategori...</option>
            ) : (
              categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))
            )}
          </select>
        </label>

        <Input
          label="Harga (Rp)"
          required
          type="number"
          min="0"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          placeholder="42000"
          disabled={saving}
        />

        <Input
          label="Glyph / Emoji"
          value={form.glyph}
          onChange={(e) => setForm({ ...form, glyph: e.target.value })}
          placeholder="📦"
          hint="Emoji atau karakter pendek untuk representasi visual."
          disabled={saving}
        />

        <Input
          label="URL Gambar (opsional)"
          value={form.image_url}
          onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          placeholder="https://..."
          hint="Upload gambar dulu lewat menu Upload Image."
          disabled={saving}
        />

        <label className="block mb-4">
          <span className="text-xs font-medium mb-1.5 block" style={{ color: COLORS.text }}>
            Stok
          </span>
          <select
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
            disabled={saving}
            className="w-full rounded-lg px-3 py-2.5 text-sm outline-none disabled:opacity-50"
            style={selectStyle}
          >
            {STOCK_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2 mb-3 text-sm" style={{ color: COLORS.text }}>
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            disabled={saving}
          />
          Tandai sebagai produk unggulan
        </label>

        <label className="flex items-center gap-2 mb-5 text-sm" style={{ color: COLORS.text }}>
          <input
            type="checkbox"
            checked={form.is_active}
            onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
            disabled={saving}
          />
          Produk aktif (tampil di storefront)
        </label>

        <div className="flex gap-2">
          <Button
            variant="outline"
            fullWidth
            onClick={() => setModalOpen(false)}
            disabled={saving}
          >
            Batal
          </Button>
          <Button
            variant="primary"
            fullWidth
            onClick={saveProduct}
            disabled={saving}
          >
            {saving ? "Menyimpan..." : editing ? "Simpan" : "Tambah"}
          </Button>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={onDelete}
        title="Hapus produk?"
        description={deleteTarget ? `"${deleteTarget.name}" akan dihapus permanen dari database.` : ""}
        confirmLabel="Hapus"
        danger
      />
    </>
  );
}
