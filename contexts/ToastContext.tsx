"use client";

import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";

export type ToastType = "success" | "error" | "info" | "warning";

export interface ToastAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  action?: ToastAction;
  createdAt: number;
  ttlMs: number;
}

type ToastContextType = {
  toasts: ToastItem[];
  push: (toast: Omit<ToastItem, "id" | "createdAt" | "ttlMs"> & { ttlMs?: number }) => void;
  dismiss: (id: string) => void;
  clear: () => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

function newId() {
  return `t_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Record<string, any>>({});

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timersRef.current[id];
    if (timer) {
      clearTimeout(timer);
      delete timersRef.current[id];
    }
  }, []);

  const clear = useCallback(() => {
    setToasts([]);
    for (const id of Object.keys(timersRef.current)) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
  }, []);

  const push = useCallback(
    (toast: Omit<ToastItem, "id" | "createdAt" | "ttlMs"> & { ttlMs?: number }) => {
      const id = newId();
      const createdAt = Date.now();
      const ttlMs = toast.ttlMs ?? (toast.type === "error" ? 7000 : 4500);
      const item: ToastItem = { ...toast, id, createdAt, ttlMs };
      setToasts((prev) => [item, ...prev].slice(0, 4));
      timersRef.current[id] = setTimeout(() => dismiss(id), ttlMs);
    },
    [dismiss]
  );

  const value = useMemo(() => ({ toasts, push, dismiss, clear }), [toasts, push, dismiss, clear]);

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToasts() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToasts must be used within ToastProvider");
  return ctx;
}

