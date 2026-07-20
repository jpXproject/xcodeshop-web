"use client";

import React, { useMemo, useState } from "react";
import { Download, Printer } from "lucide-react";
import { COLORS, rupiah } from "../../../lib/tokens";
import AdminTopbar from "../../../components/admin/AdminTopbar";
import DataTable from "../../../components/admin/DataTable";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import SearchBar from "../../../components/ui/SearchBar";
import CategoryChip from "../../../components/ui/CategoryChip";
import { useToast } from "../../../components/ui/Toast";

// Dummy data — ganti dengan query Supabase (tabel `orders`) saat integrasi backend.
const INITIAL_ORDERS = [
  { id: "XCS-00044", product: "Ability Spin x10", buyer: "budi_92", whatsapp: "6281234567890", total: 42000, status: "processing", createdAt: "20 Jul 2026" },
  { id: "XCS-00043", product: "Boost Peruntungan x8 — 24 Jam", buyer: "raka_ff", whatsapp: "6281234567891", total: 89000, status: "completed", createdAt: "20 Jul 2026" },
  { id: "XCS-00042", product: "Top Up Robux 400", buyer: "sinta.k", whatsapp: "6281234567892", total: 58000, status: "paid", createdAt: "19 Jul 2026" },
  { id: "XCS-00041", product: "Ability Spin x10", buyer: "dimas99", whatsapp: "6281234567893", total: 42000, status: "completed", createdAt: "19 Jul 2026" },
  { id: "XCS-00040", product: "Boost Peruntungan x8 — 24 Jam", buyer: "player_x", whatsapp: "6281234567894", total: 89000, status: "cancelled", createdAt: "18 Jul 2026" },
];

const STATUS_FILTERS = [
  { id: "semua", label: "Semua" },
  { id: "waiting", label: "Menunggu" },
  { id: "paid", label: "Dibayar" },
  { id: "processing", label: "Diproses" },
  { id: "completed", label: "Selesai" },
  { id: "cancelled", label: "Dibatalkan" },
];

const STATUS_LABEL = { waiting: "Menunggu", paid: "Dibayar", processing: "Diproses", completed: "Selesai", cancelled: "Dibatalkan" };
const STATUS_COLOR = { waiting: COLORS.textMuted, paid: COLORS.secondary, processing: COLORS.primary, completed: COLORS.success, cancelled: COLORS.danger };

function exportCSV(rows) {
  try {
    if (!rows || rows.length === 0) {
      console.warn("No data to export");
      return;
    }

    const header = ["Invoice", "Produk", "Username", "WhatsApp", "Total", "Status", "Tanggal"];
    const lines = rows.map((r) => [r.id, r.product, r.buyer, r.whatsapp, r.total, STATUS_LABEL[r.status], r.createdAt].join(","));
    const csv = [header.join(","), ...lines].join("\n");
    
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement("a");
    a.href = url;
    a.download = `xcodeshop-orders-${new Date().toISOString().split("T")[0]}.csv`;
    a.style.display = "none";
    
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    // Clean up the URL object after a short delay to ensure download completes
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 100);
  } catch (error) {
    console.error("Failed to export CSV:", error);
    throw new Error("Gagal mengekspor CSV. Silakan coba lagi.");
  }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("semua");
  const { showToast } = useToast();

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchStatus = statusFilter === "semua" || o.status === statusFilter;
      const matchQuery = o.id.toLowerCase().includes(query.toLowerCase()) || o.buyer.toLowerCase().includes(query.toLowerCase());
      return matchStatus && matchQuery;
    });
  }, [orders, query, statusFilter]);

  const handleExportCSV = () => {
    try {
      exportCSV(filtered);
      showToast("CSV berhasil diunduh", "success");
    } catch (error) {
      showToast("Gagal mengekspor CSV. Silakan coba lagi.", "error");
    }
  };

  const updateStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    showToast(`Status ${id} diubah ke ${STATUS_LABEL[status]}`, "success");
  };

  return (
    <>
      <AdminTopbar
        title="Orders"
        description="Kelola dan pantau semua pesanan"
        action={<Button variant="secondary" leftIcon={Download} onClick={handleExportCSV}>Export CSV</Button>}
      />

      <div className="p-6 sm:p-8">
        <SearchBar value={query} onChange={setQuery} placeholder="Cari invoice atau username..." className="mb-4 max-w-sm" />
        <div className="flex flex-wrap gap-2 mb-5">
          {STATUS_FILTERS.map((s) => (
            <CategoryChip key={s.id} label={s.label} active={statusFilter === s.id} onClick={() => setStatusFilter(s.id)} />
          ))}
        </div>

        <Card padding="none">
          <DataTable
            emptyLabel="Tidak ada order dengan filter ini."
            columns={[
              { key: "id", label: "Invoice" },
              { key: "product", label: "Produk" },
              { key: "buyer", label: "Username" },
              { key: "total", label: "Total", render: (r) => rupiah(r.total) },
              { key: "createdAt", label: "Tanggal" },
              {
                key: "status",
                label: "Status",
                render: (r) => (
                  <select
                    value={r.status}
                    onChange={(e) => updateStatus(r.id, e.target.value)}
                    className="text-xs font-medium rounded-md px-2 py-1 outline-none"
                    style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, color: STATUS_COLOR[r.status] }}
                  >
                    {Object.entries(STATUS_LABEL).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                ),
              },
              {
                key: "actions",
                label: "",
                render: () => (
                  <button className="flex items-center gap-1 text-xs" style={{ color: COLORS.textMuted }}>
                    <Printer size={13} /> Cetak
                  </button>
                ),
              },
            ]}
            rows={filtered}
          />
        </Card>
      </div>
    </>
  );
}
