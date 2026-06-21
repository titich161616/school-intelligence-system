"use client";
import React, { createContext, useCallback, useContext, useState } from "react";

/* Tiny global toast system + ActionButton so no button is ever a no-op. */

type Toast = { id: number; msg: string; tone: "success" | "info" | "error" };
type Ctx = { show: (msg: string, tone?: Toast["tone"]) => void };

const ToastContext = createContext<Ctx>({ show: () => {} });
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = (msg: string, tone: Toast["tone"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  };

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div className="pointer-events-none fixed bottom-6 right-6 z-[100000] flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm shadow-theme-lg ${
              t.tone === "error"
                ? "border-error-200 bg-error-50 text-error-600 dark:border-error-500/30 dark:bg-gray-900 dark:text-error-400"
                : t.tone === "info"
                ? "border-brand-200 bg-brand-50 text-brand-600 dark:border-brand-500/30 dark:bg-gray-900 dark:text-brand-400"
                : "border-success-200 bg-success-50 text-success-600 dark:border-success-500/30 dark:bg-gray-900 dark:text-success-500"
            }`}
          >
            <span>{t.tone === "error" ? "⚠" : t.tone === "info" ? "ℹ" : "✓"}</span>
            <span className="font-medium">{t.msg}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/* A button that always does *something* — fires a toast (and optional onClick). */
export function ActionButton({
  children,
  toast,
  tone = "success",
  className = "",
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  toast: string;
  tone?: Toast["tone"];
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const { show } = useToast();
  return (
    <button
      type={type}
      onClick={() => {
        onClick?.();
        show(toast, tone);
      }}
      className={className}
    >
      {children}
    </button>
  );
}
