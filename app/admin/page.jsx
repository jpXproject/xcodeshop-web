"use client";

import React from "react";
import { ShoppingBag, Package, Wallet, Clock } from "lucide-react";
import { COLORS, FONT_HEADING, rupiah } from "../../lib/tokens";
import AdminTopbar from "../../components/admin/AdminTopbar";
import StatCard from "../../components/admin/StatCard";
import DataTable from "../../components/admin/DataTable";
import Card from "../../components/ui/Card";

// Dummy data — ganti dengan query Supabase (orders, products) saat integrasi backend.
const RECENT_ORDERS = [
  { id: "XCS-00044", product: "Ability Spin x10", buyer: "budi_92", total: 42000, status: "processing", createdAt: "20 Jul, 09:12" },
  { id: "XCS-00043", product: "Boost Peruntungan x8 — 24 Jam", buyer: "raka_ff", total: 89000, status: "completed", createdAt: "20 Jul, 08:45" },
  { id: "XCS-00042", product: "Top Up Robux 400", buyer: "sinta.k", total: 58000, status: "paid", createdAt: "19 Jul, 22:03" },
  { id: "XCS-00041", product: "Ability Spin x10", buyer: "dimas99", total: 42000, status: "completed", createdAt: "19 Jul, 19:30" },
  { id: "XCS-00040", product: "Boost Peruntungan x8 — 24 Jam", buyer: "player_x", total: 89000, status: "cancelled", createdAt: "18 Jul, 14:20" },
];

const STATUS_VARIANT = {
  waiting: { label: "Menunggu", color: COLORS.textMuted },
  paid: { label: "Dibayar", color: COLORS.secondary },
  processing: { label: "Diproses", color: COLORS.primary },
  completed: { label: "Selesai", color: COLORS.success },
  cancelled: { label: "Dibatalkan", color: COLORS.danger },
};

export default function AdminDashboardPage() {
  return (
    <>
      <AdminTopbar title="Dashboard" description="Ringkasan performa toko hari ini" />

      <div className="p-6 sm:p-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={Wallet} label="Pendapatan Hari Ini" value={rupiah(1245000)} trend="+12% dari kemarin" />
          <StatCard icon={ShoppingBag} label="Order Baru" value="18" trend="+4 dari kemarin" />
          <StatCard icon={Clock} label="Menunggu Diproses" value="3" trend="Perlu ditindak" trendUp={false} />
          <StatCard icon={Package} label="Produk Aktif" value="42" />
        </div>

        <Card padding="none">
          <div className="px-5 py-4" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
            <h2 className="text-sm font-semibold" style={{ fontFamily: FONT_HEADING }}>Order Terbaru</h2>
          </div>
          <DataTable
            columns={[
              { key: "id", label: "Invoice" },
              { key: "product", label: "Produk" },
              { key: "buyer", label: "Username" },
              { key: "total", label: "Total", render: (r) => rupiah(r.total) },
              {
                key: "status",
                label: "Status",
                render: (r) => (
                  <span className="text-xs font-medium" style={{ color: STATUS_VARIANT[r.status].color }}>
                    {STATUS_VARIANT[r.status].label}
                  </span>
                ),
              },
              { key: "createdAt", label: "Waktu" },
            ]}
            rows={RECENT_ORDERS}
          />
        </Card>
      </div>
    </>
  );
}
