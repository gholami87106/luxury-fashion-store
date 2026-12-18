"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Sparkles, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 left-5 z-[100] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      dir="rtl"
    >
      {toasts.map((toast) => {
        const borderClass =
          toast.type === "error"
            ? "border-rose-500/45 bg-[#160B10]/95"
            : toast.type === "info"
            ? "border-slate-500/40 bg-[#0D1320]/95"
            : "border-[#D4AF37]/50 bg-[#0B101B]/95";

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border backdrop-blur-xl shadow-2xl animate-page-enter ${borderClass}`}
          >
            <div className="flex items-center gap-2.5">
              {toast.type === "error" ? (
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              ) : toast.type === "info" ? (
                <Sparkles className="w-5 h-5 text-[#E5C76B] shrink-0" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
              )}
              <p className="text-xs sm:text-sm font-medium text-slate-100 leading-relaxed">
                {toast.title}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-slate-400 hover:text-white transition-colors p-1"
              aria-label="بستن پیام"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
