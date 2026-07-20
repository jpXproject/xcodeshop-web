"use client";

import React from "react";
import { COLORS } from "../../lib/tokens";
import GlobalStyles from "../../components/ui/GlobalStyles";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { ToastProvider } from "../../components/ui/Toast";

export default function AdminLayout({ children }) {
  return (
    <ToastProvider>
      <div className="w-full min-h-screen flex" style={{ background: COLORS.bg, color: COLORS.text, fontFamily: "'Inter', sans-serif" }}>
        <GlobalStyles />
        <AdminSidebar />
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </ToastProvider>
  );
}
