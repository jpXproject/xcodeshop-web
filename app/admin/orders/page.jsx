"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Download, Printer, RefreshCw } from "lucide-react";
import { COLORS, rupiah } from "../../../lib/tokens";
import {
  fetchOrders,
  updateOrderStatus,
} from "../../../lib/admin-orders-service";
import AdminTopbar from "../../../components/admin/AdminTopbar";
import DataTable from "../../../components/admin/DataTable";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import SearchBar from "../../../components/ui/SearchBar";
import CategoryChip from "../../../components/ui/CategoryChip";
import { Skeleton } from "../../../components/ui/Skeleton";
import { useToast } from "../../../components/ui/Toast";

const STATUS_FILTERS = [
  { id: "semua", label: "Semua" },
  { id: "waiting", label: "Menunggu" },
  { id: "paid", label: "Dibayar" },
  { id: "processing", label: "Diproses" },
  { id: "completed", label: "Selesai" },
  { id: "cancelled", label: "Dibatalkan" },
];

const STATUS_LABEL = {
  waiting: "Menunggu",
  paid: "Dibayar",
  processing: "Diproses",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};
const STATUS_COLOR = {
  waiting: COLORS.textMuted,
  paid: COLORS.secondary,
  processing: COLORS.primary,
  completed: COLORS.success,
  cancelled: COLORS.danger,
};

const PAYMENT_LABEL = { qris: "QRIS", va: "Virtual Account" };

function formatDate(iso) {
  if (!iso) return "—";
  try {
    const d = new Date(iso);
    return d.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function escapeCSV(val) {
  if (val == null) return "";
  const s = String(val);
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function exportCSV(rows) {
  if (!rows || rows.length === 0) {
    throw new Error("Tidak ada data untuk diekspor.");
  }
  const header = ["Invoice", "Produk", "Username", "WhatsApp", "Total", "Status", "Payment", "Tanggal"];
  const lines = rows.map((r) =>
    [
      r.id,
      r.products?.name || `Product #${r.product_id}`,
      r.username,
      r.whatsapp,
      r.total,
      STATUS_LABEL[r.status] || r.status,
      PAYMENT_LABEL[r.payment_method] || r.payment_method,
      formatDate(r.created_at),
    ]
      .map(escapeCSV)
      .join(",")
  );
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
  setTimeout(() => URL.revokeObjectURL(url), 100);
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("semua");
  const { showToast } = useToast();

  useEffect(() => {
    load(statusFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  async function load(filter) {
    setLoading(true);
    try {
      const data = await fetchOrders(filter);
      setOrders(data);
    } catch (err) {
      showToast(err.message || "Gagal memuat pesanan", "error");
    } finally {
      setLoading(false);
    }
  }

  const filtered = useMemo(() => {
    if (!query.trim()) return orders;
    const q = query.toLowerCase();
    return orders.filter((o) => {
      const productName = o.products?.name?.toLowerCase() || "";
      return (
        o.id.toLowerCase().includes(q) ||
        o.username?.toLowerCase().includes(q) ||
        productName.includes(q)
      );
    });
  }, [orders, query]);

  function handleExportCSV() {
    try {
      exportCSV(filtered);
      showToast("CSV berhasil diunduh", "success");
    } catch (err) {
      showToast(err.message || "Gagal mengekspor CSV", "error");
    }
  }

  async function handleStatusChange(order, newStatus) {
    if (newStatus === order.status) return;
    // Optimistic update
    setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, status: newStatus } : o)));
    try {
      await updateOrderStatus(order.id, newStatus);
      showToast(`Status ${order.id} diubah ke ${STATUS_LABEL[newStatus]}`, "success");
    } catch (err) {
      // Rollback
      setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, status: order.status } : o)));
      showToast(err.message || "Gagal mengubah status", "error");
    }
  }

  return (
    <>
      <AdminTopbar
        title="Orders"
        description={`Kelola dan pantau semua pesanan (${orders.length} data)`}
        action={
          <div className="flex gap-2">
            <Button
              variant="outline"
              leftIcon={RefreshCw}
              onClick={() => load(statusFilter)}
              disabled={loading}
            >
              Refresh
            </Button>
            <Button variant="secondary" leftIcon={Download} onClick={handleExportCSV} disabled={loading || filtered.length === 0}>
              Export CSV
            </Button>
          </div>
        }
      />

      <div className="p-6 sm:p-8">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Cari invoice, username, atau produk..."
          loading={loading}
          className="mb-4 max-w-sm"
        />
        <div className="flex flex-wrap gap-2 mb-5">
          {STATUS_FILTERS.map((s) => (
            <CategoryChip
              key={s.id}
              label={s.label}
              active={statusFilter === s.id}
              onClick={() => setStatusFilter(s.id)}
            />
          ))}
        </div>

        <Card padding="none">
          {loading ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <Skeleton width="15%" height="0.9rem" />
                  <Skeleton width="25%" height="0.9rem" />
                  <Skeleton width="15%" height="0.9rem" />
                  <Skeleton width="15%" height="0.9rem" />
                  <Skeleton width="12%" height="0.9rem" />
                </div>
              ))}
            </div>
          ) : (
            <DataTable
              emptyLabel="Tidak ada order dengan filter ini."
              columns={[
                { key: "id", label: "Invoice" },
                {
                  key: "product",
                  label: "Produk",
                  render: (r) => r.products?.name || `Product #${r.product_id}`,
                },
                { key: "username", label: "Username" },
                {
                  key: "whatsapp",
                  label: "WhatsApp",
                  render: (r) => <span style={{ color: COLORS.textMuted }}>{r.whatsapp || "—"}</span>,
                },
                { key: "total", label: "Total", render: (r) => rupiah(r.total) },
                {
                  key: "status",
                  label: "Status",
                  render: (r) => (
                    <select
                      value={r.status}
                      onChange={(e) => handleStatusChange(r, e.target.value)}
                      className="text-xs font-medium rounded-md px-2 py-1 outline-none cursor-pointer"
                      style={{
                        background: COLORS.surface,
                        border: `1px solid ${COLORS.border}`,
                        color: STATUS_COLOR[r.status] || COLORS.text,
                      }}
                    >
                      {Object.entries(STATUS_LABEL).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                  ),
                },
                {
                  key: "createdAt",
                  label: "Tanggal",
                  render: (r) => <span style={{ color: COLORS.textMuted }}>{formatDate(r.created_at)}</span>,
                },
                {
                  key: "actions",
                  label: "",
                  render: (r) => (
                    <button
                      onClick={() => showToast(`Invoice ${r.id} siap dicetak`, "info")}
                      className="flex items-center gap-1 text-xs"
                      style={{ color: COLORS.textMuted }}
                    >
                      <Printer size={13} /> Cetak
                    </button>
                  ),
                },
              ]}
              rows={filtered}
            />
          )}
        </Card>
      </div>
    </>
  );
}
