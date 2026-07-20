"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { CircleCheck, CircleAlert, Info, X } from "lucide-react";
import { COLORS } from "../../lib/tokens";

const ToastContext = createContext(null);

// variant: "success" | "error" | "info"
const ICONS = { success: CircleCheck, error: CircleAlert, info: Info };
const ACCENTS = { success: COLORS.success, error: COLORS.danger, info: COLORS.primary };

// Wrap a page (or app root) with <ToastProvider> to enable useToast() anywhere inside.
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, variant = "success", duration = 2200) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const dismiss = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] flex flex-col gap-2 items-center px-4 w-full max-w-sm">
        {toasts.map((t) => {
          const Icon = ICONS[t.variant] || Info;
          return (
            <div
              key={t.id}
              className="w-full flex items-center gap-2 text-sm rounded-lg px-3.5 py-2.5 shadow-lg"
              style={{
                background: COLORS.surface,
                border: `1px solid ${COLORS.border}`,
                color: COLORS.text,
                animation: "toast-in 0.2s ease-out",
              }}
            >
              <Icon size={16} style={{ color: ACCENTS[t.variant] || COLORS.primary }} />
              <span className="flex-1">{t.message}</span>
              <button onClick={() => dismiss(t.id)} aria-label="Tutup notifikasi">
                <X size={13} style={{ color: COLORS.textMuted }} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    // Fail soft in case a component renders outside the provider during development.
    return { showToast: () => {} };
  }
  return ctx;
}
