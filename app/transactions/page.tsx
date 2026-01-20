"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useTxHistory } from "@/contexts/TxContext";
import { NETWORK_LABELS } from "@/lib/constants";

function shortHash(hash: string) {
  if (!hash) return "—";
  return `${hash.slice(0, 10)}…${hash.slice(-8)}`;
}

function formatTime(ts: number) {
  try {
    return new Date(ts).toLocaleString();
  } catch {
    return "";
  }
}

function statusBadge(status: string) {
  switch (status) {
    case "confirmed":
      return "border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-100";
    case "failed":
      return "border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-100";
    default:
      return "border-sky-200 bg-sky-50/70 text-sky-900 dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-sky-100";
  }
}

export default function TransactionsPage() {
  const { txs, clearAll } = useTxHistory();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return txs;
    return txs.filter((t) =>
      [t.hash, t.title, t.description, t.action].some((v) =>
        (v || "").toString().toLowerCase().includes(q)
      )
    );
  }, [txs, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="heading">Activity</h1>
          <p className="subheading">A clean transaction history for everything you do in the app.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tx hash, action, candidate…"
            className="w-full sm:w-72 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-400 dark:border-slate-800/60 dark:bg-slate-900/40 dark:text-slate-100 dark:placeholder:text-slate-400"
          />
          <button
            className="btn-secondary"
            onClick={clearAll}
            disabled={txs.length === 0}
            title="Clears local history only"
          >
            Clear
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-6">
          <p className="text-sm text-slate-700 dark:text-slate-200">
            No transactions yet. Try adding a candidate, registering a voter, or casting a vote.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/admin" className="btn-primary">
              Go to Admin
            </Link>
            <Link href="/" className="btn-secondary">
              Go to Vote
            </Link>
          </div>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-0 border-b border-slate-200/60 px-6 py-3 text-xs font-semibold text-slate-600 dark:border-slate-800/60 dark:text-slate-300">
            <div className="col-span-2">Status</div>
            <div className="col-span-4">Action</div>
            <div className="col-span-3">Transaction</div>
            <div className="col-span-3">Time</div>
          </div>
          <ul className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
            {filtered.map((t) => (
              <li key={t.hash} className="px-6 py-4 hover:bg-slate-50/60 dark:hover:bg-slate-900/30 transition-colors">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-2">
                    <span className={`pill border ${statusBadge(t.status)}`}>{t.status}</span>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{t.title}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {NETWORK_LABELS[t.chainId] || `chainId ${t.chainId}`}
                      {t.description ? ` • ${t.description}` : ""}
                    </p>
                  </div>
                  <div className="md:col-span-3">
                    <p className="font-mono text-sm text-slate-900 dark:text-slate-100">{shortHash(t.hash)}</p>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {t.explorerUrl && (
                        <a
                          href={t.explorerUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-semibold text-primary-700 hover:underline dark:text-primary-300"
                        >
                          View on explorer
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="md:col-span-3">
                    <p className="text-sm text-slate-700 dark:text-slate-200">{formatTime(t.createdAt)}</p>
                    {t.status === "failed" && t.meta?.reason && (
                      <p className="mt-1 text-xs text-rose-700 dark:text-rose-200">{String(t.meta.reason)}</p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

