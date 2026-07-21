"use client";

import React, { useEffect, useState } from "react";
import { ShoppingBag, Package, Wallet, Clock, RefreshCw } from "lucide-react";
import { COLORS, FONT_HEADING, rupiah } from "../../lib/tokens";
import { fetchOrders, fetchDashboardStats } from "../../lib/admin-orders-service";
import AdminTopbar from "../../components/admin/AdminTopbar";
import StatCard from "../../components/admin/StatCard";
import DataTable from "../../components/admin/DataTable";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { Skeleton } from "../../components/ui/Skeleton";
import { useToast } from "../../components/ui/Toast";

const STATUS_VARIANT = {
  waiting: { label: "Menunggu", color: COLORS.textMuted },
  paid: { label: "Dibayar", color: COLORS.secondary },
  processing: { label: "Diproses", color: COLORS.primary },
  completed: { label: "Selesai", color: COLORS.success },
  cancelled: { label: "Dibatalkan", color: COLORS.danger },
};

function formatTime(iso) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    revenueToday: 0,
    orderCountToday: 0,
    pendingCount: 0,
    activeProducts: null,
  });
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  async function load() {
    setLoading(true);
    try {
      const [s, recentOrders] = await Promise.all([
        fetchDashboardStats(),
        fetchOrders("semua"),
      ]);
      setStats(s);
      setRecent((recentOrders || []).slice(0, 8));
    } catch (err) {
      showToast(err.message || "Gagal memuat dashboard", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <AdminTopbar
        title="Dashboard"
        description="Ringkasan performa toko hari ini"
        action={
          <Button variant="outline" leftIcon={RefreshCw} onClick={load} disabled={loading}>
            Refresh
          </Button>
        }
      />

      <div className="p-6 sm:p-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={Wallet}
            label="Pendapatan Hari Ini"
            value={loading ? "…" : rupiah(stats.revenueToday)}
          />
          <StatCard
            icon={ShoppingBag}
            label="Order Baru"
            value={loading ? "…" : String(stats.orderCountToday)}
            trend={stats.orderCountToday > 0 ? "Hari ini" : "Belum ada order"}
          />
          <StatCard
            icon={Clock}
            label="Menunggu Diproses"
            value={loading ? "…" : String(stats.pendingCount)}
            trend={stats.pendingCount > 0 ? "Perlu ditindak" : "Aman"}
            trendUp={stats.pendingCount === 0}
          />
          <StatCard
            icon={Package}
            label="Produk Aktif"
            value={
              loading
                ? "…"
                : stats.activeProducts == null
                ? "—"
                : String(stats.activeProducts)
            }
            trend={stats.activeProducts == null ? "Jalankan migration is_active" : undefined}
          />
        </div>

        <Card padding="none">
          <div
            className="px-5 py-4 flex items-center justify-between"
            style={{ borderBottom: `1px solid ${COLORS.border}` }}
          >
            <h2 className="text-sm font-semibold" style={{ fontFamily: FONT_HEADING }}>
              Order Terbaru
            </h2>
            <span className="text-xs" style={{ color: COLORS.textMuted }}>
              {loading ? "Memuat..." : `${recent.length} pesanan`}
            </span>
          </div>
          {loading ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <Skeleton width="15%" height="0.9rem" />
                  <Skeleton width="30%" height="0.9rem" />
                  <Skeleton width="15%" height="0.9rem" />
                  <Skeleton width="15%" height="0.9rem" />
                </div>
              ))}
            </div>
          ) : (
            <DataTable
              emptyLabel="Belum ada pesanan. Order pertama akan muncul di sini."
              columns={[
                { key: "id", label: "Invoice" },
                {
                  key: "product",
                  label: "Produk",
                  render: (r) => r.products?.name || `Product #${r.product_id}`,
                },
                { key: "username", label: "Username" },
                { key: "total", label: "Total", render: (r) => rupiah(r.total) },
                {
                  key: "status",
                  label: "Status",
                  render: (r) => (
                    <span
                      className="text-xs font-medium"
                      style={{ color: STATUS_VARIANT[r.status]?.color || COLORS.text }}
                    >
                      {STATUS_VARIANT[r.status]?.label || r.status}
                    </span>
                  ),
                },
                {
                  key: "createdAt",
                  label: "Waktu",
                  render: (r) => <span style={{ color: COLORS.textMuted }}>{formatTime(r.created_at)}</span>,
                },
              ]}
              rows={recent}
            />
          )}
        </Card>
      </div>
    </>
  );
}
