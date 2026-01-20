"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getExplorerTxUrl, getNetworkId } from "@/lib/constants";

export type TxStatus = "submitted" | "confirmed" | "failed";

export type TxAction =
  | "vote"
  | "register_voter"
  | "add_candidate"
  | "other";

export interface TxRecord {
  hash: string;
  chainId: number;
  action: TxAction;
  title: string;
  description?: string;
  status: TxStatus;
  createdAt: number; // epoch ms
  updatedAt: number; // epoch ms
  explorerUrl?: string;
  meta?: Record<string, any>;
}

type TxContextType = {
  txs: TxRecord[];
  addTx: (tx: Omit<TxRecord, "createdAt" | "updatedAt" | "explorerUrl">) => void;
  markConfirmed: (hash: string) => void;
  markFailed: (hash: string, reason?: string) => void;
  clearAll: () => void;
};

const STORAGE_KEY = "tx_history_v1";

const TxContext = createContext<TxContextType | undefined>(undefined);

function normalizeHash(hash: string) {
  return (hash || "").trim();
}

export function TxProvider({ children }: { children: React.ReactNode }) {
  const [txs, setTxs] = useState<TxRecord[]>([]);

  // Load once
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as TxRecord[];
      if (Array.isArray(parsed)) setTxs(parsed);
    } catch {
      // ignore
    }
  }, []);

  // Persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(txs.slice(0, 200)));
    } catch {
      // ignore
    }
  }, [txs]);

  const addTx = useCallback((tx: Omit<TxRecord, "createdAt" | "updatedAt" | "explorerUrl">) => {
    const now = Date.now();
    const hash = normalizeHash(tx.hash);
    if (!hash) return;

    const chainId = Number.isFinite(tx.chainId) ? tx.chainId : getNetworkId();
    const explorerUrl = getExplorerTxUrl(chainId, hash);

    setTxs((prev) => {
      // De-dupe by hash
      const existingIdx = prev.findIndex((t) => t.hash.toLowerCase() === hash.toLowerCase());
      const next: TxRecord = {
        ...tx,
        hash,
        chainId,
        createdAt: now,
        updatedAt: now,
        explorerUrl,
      };
      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx] = { ...copy[existingIdx], ...next, updatedAt: now };
        return copy;
      }
      return [next, ...prev].slice(0, 200);
    });
  }, []);

  const markConfirmed = useCallback((hash: string) => {
    const h = normalizeHash(hash);
    if (!h) return;
    setTxs((prev) =>
      prev.map((t) =>
        t.hash.toLowerCase() === h.toLowerCase()
          ? { ...t, status: "confirmed", updatedAt: Date.now() }
          : t
      )
    );
  }, []);

  const markFailed = useCallback((hash: string, reason?: string) => {
    const h = normalizeHash(hash);
    if (!h) return;
    setTxs((prev) =>
      prev.map((t) =>
        t.hash.toLowerCase() === h.toLowerCase()
          ? {
              ...t,
              status: "failed",
              updatedAt: Date.now(),
              meta: { ...(t.meta || {}), reason },
            }
          : t
      )
    );
  }, []);

  const clearAll = useCallback(() => setTxs([]), []);

  const value = useMemo(() => ({ txs, addTx, markConfirmed, markFailed, clearAll }), [txs, addTx, markConfirmed, markFailed, clearAll]);

  return <TxContext.Provider value={value}>{children}</TxContext.Provider>;
}

export function useTxHistory() {
  const ctx = useContext(TxContext);
  if (!ctx) throw new Error("useTxHistory must be used within TxProvider");
  return ctx;
}

