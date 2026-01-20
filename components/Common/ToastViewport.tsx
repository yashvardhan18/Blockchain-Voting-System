"use client";

import React from "react";
import Link from "next/link";
import { useToasts } from "@/contexts/ToastContext";

function typeStyles(type: string) {
  switch (type) {
    case "success":
      return "border-emerald-200 bg-emerald-50/80 text-emerald-950 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-100";
    case "error":
      return "border-rose-200 bg-rose-50/80 text-rose-950 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-100";
    case "warning":
      return "border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-100";
    default:
      return "border-sky-200 bg-sky-50/80 text-sky-950 dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-sky-100";
  }
}

export function ToastViewport() {
  const { toasts, dismiss } = useToasts();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed right-4 top-20 z-[60] w-[min(420px,calc(100vw-2rem))] space-y-3">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`card p-4 border ${typeStyles(t.type)} shadow-[0_18px_60px_-35px_rgba(15,23,42,0.55)]`}
          role="status"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-bold leading-5">{t.title}</p>
              {t.message && <p className="mt-1 text-sm opacity-90">{t.message}</p>}
              {t.action && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {t.action.href ? (
                    <Link
                      href={t.action.href}
                      className="btn-secondary !px-3 !py-1.5 text-xs"
                      onClick={() => dismiss(t.id)}
                    >
                      {t.action.label}
                    </Link>
                  ) : (
                    <button
                      className="btn-secondary !px-3 !py-1.5 text-xs"
                      onClick={() => {
                        t.action?.onClick?.();
                        dismiss(t.id);
                      }}
                    >
                      {t.action.label}
                    </button>
                  )}
                  <button className="btn-secondary !px-3 !py-1.5 text-xs" onClick={() => dismiss(t.id)}>
                    Dismiss
                  </button>
                </div>
              )}
            </div>
            <button
              aria-label="Dismiss"
              onClick={() => dismiss(t.id)}
              className="rounded-lg px-2 py-1 text-slate-700 hover:bg-white/50 dark:text-slate-200 dark:hover:bg-slate-900/40"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

