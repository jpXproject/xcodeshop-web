"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { COLORS, rupiah } from "../../../lib/tokens";
import AdminTopbar from "../../../components/admin/AdminTopbar";
import DataTable from "../../../components/admin/DataTable";
import Card from "../../../components/ui/Card";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Modal from "../../../components/ui/Modal";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";
import SearchBar from "../../../components/ui/SearchBar";
import { useToast } from "../../../components/ui/Toast";

// Dummy data — ganti dengan tabel `products` di Supabase saat integrasi backend.
const INITIAL_PRODUCTS = [
  { id: 1, name: "Ability Spin x10", category: "Fish It", price: 42000, stock: "ready", featured: true, active: true },
  { id: 2, name: "Boost Peruntungan x8 — 24 Jam", category: "Fish It", price: 89000, stock: "ready", featured: true, active: true },
  { id: 3, name: "Top Up Robux 400", category: "Top Up", price: 58000, stock: "ready", featured: false, active: true },
  { id: 4, name: "Pancing Legendaris", category: "Fish It", price: 33500, stock: "habis", featured: false, active: false },
];

const emptyForm = { name: "", category: "Fish It", price: "", stock: "ready", featured: false, active: true };

export default function AdminProductsPage() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { showToast } = useToast();

  const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setForm({ ...product, price: String(product.price) });
    setModalOpen(true);
  };

  const saveProduct = () => {
    if (!form.name.trim() || !form.price) {
      showToast("Nama dan harga wajib diisi", "error");
      return;
    }
    if (editing) {
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...form, price: Number(form.price) } : p)));
      showToast("Produk berhasil diperbarui", "success");
    } else {
      setProducts((prev) => [...prev, { ...form, price: Number(form.price), id: Date.now() }]);
      showToast("Produk baru berhasil ditambahkan", "success");
    }
    setModalOpen(false);
  };

  const toggleActive = (id) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p)));
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast("Produk dihapus", "success");
    setDeleteTarget(null);
  };

  return (
    <>
      <AdminTopbar
        title="Products"
        description="Kelola item, harga, dan stok"
        action={<Button variant="primary" leftIcon={Plus} onClick={openCreate}>Tambah Produk</Button>}
      />

      <div className="p-6 sm:p-8">
        <SearchBar value={query} onChange={setQuery} placeholder="Cari produk..." className="mb-4 max-w-sm" />

        <Card padding="none">
          <DataTable
            emptyLabel="Belum ada produk. Tambahkan produk pertama kamu."
            columns={[
              { key: "name", label: "Nama Produk" },
              { key: "category", label: "Kategori" },
              { key: "price", label: "Harga", render: (r) => rupiah(r.price) },
              {
                key: "stock",
                label: "Stok",
                render: (r) => (
                  <Badge variant={r.stock === "ready" ? "success" : r.stock === "limited" ? "default" : "danger"}>
                    {r.stock === "ready" ? "Tersedia" : r.stock === "limited" ? "Terbatas" : "Habis"}
                  </Badge>
                ),
              },
              {
                key: "featured",
                label: "Unggulan",
                render: (r) => (r.featured ? <Badge variant="primary" bold>YA</Badge> : <span style={{ color: COLORS.textMuted }}>—</span>),
              },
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
                  <div className="flex items-center gap-3">
                    <button onClick={() => openEdit(r)} aria-label="Edit produk">
                      <Pencil size={15} style={{ color: COLORS.textMuted }} />
                    </button>
                    <button onClick={() => setDeleteTarget(r)} aria-label="Hapus produk">
                      <Trash2 size={15} style={{ color: COLORS.danger }} />
                    </button>
                  </div>
                ),
              },
            ]}
            rows={filtered}
          />
        </Card>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Produk" : "Tambah Produk"} maxWidth="28rem">
        <Input label="Nama Produk" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <label className="block mb-4">
          <span className="text-xs font-medium mb-1.5 block" style={{ color: COLORS.text }}>Kategori</span>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full rounded-lg px-3 py-2.5 text-sm outline-none"
            style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, color: COLORS.text }}
          >
            <option>Fish It</option>
            <option>Top Up</option>
          </select>
        </label>
        <Input label="Harga (Rp)" required type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <label className="block mb-4">
          <span className="text-xs font-medium mb-1.5 block" style={{ color: COLORS.text }}>Stok</span>
          <select
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
            className="w-full rounded-lg px-3 py-2.5 text-sm outline-none"
            style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, color: COLORS.text }}
          >
            <option value="ready">Tersedia</option>
            <option value="limited">Terbatas</option>
            <option value="habis">Habis</option>
          </select>
        </label>
        <label className="flex items-center gap-2 mb-5 text-sm" style={{ color: COLORS.text }}>
          <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
          Tandai sebagai produk unggulan
        </label>
        <div className="flex gap-2">
          <Button variant="outline" fullWidth onClick={() => setModalOpen(false)}>Batal</Button>
          <Button variant="primary" fullWidth onClick={saveProduct}>{editing ? "Simpan" : "Tambah"}</Button>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteProduct(deleteTarget.id)}
        title="Hapus produk?"
        description={deleteTarget ? `"${deleteTarget.name}" akan dihapus permanen.` : ""}
        confirmLabel="Hapus"
        danger
      />
    </>
  );
}
