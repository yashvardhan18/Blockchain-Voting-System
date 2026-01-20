"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTxHistory } from "@/contexts/TxContext";

type NavItem = { href: string; label: string; showDot?: boolean };

function linkClass(active: boolean) {
  return [
    "rounded-xl px-3 py-2 text-sm font-medium transition-colors",
    active
      ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
      : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800/60 dark:hover:text-slate-100",
  ].join(" ");
}

export function AppNav() {
  const pathname = usePathname();
  const { txs } = useTxHistory();

  const pendingCount = useMemo(() => txs.filter((t) => t.status === "submitted").length, [txs]);

  const items: NavItem[] = [
    { href: "/", label: "Vote" },
    { href: "/results", label: "Results" },
    { href: "/transactions", label: "Activity", showDot: pendingCount > 0 },
    { href: "/admin", label: "Admin" },
  ];

  return (
    <nav className="hidden items-center gap-1 sm:flex">
      {items.map((item) => {
        const active = pathname === item.href;
        return (
          <Link key={item.href} href={item.href} className={linkClass(active)}>
            <span className="inline-flex items-center gap-2">
              {item.label}
              {item.showDot && (
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-500 opacity-30" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-500" />
                </span>
              )}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

