import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Web3Provider } from "@/contexts/Web3Context";
import { TxProvider } from "@/contexts/TxContext";
import { ToastProvider } from "@/contexts/ToastContext";
import { WalletInfo } from "@/components/Wallet/WalletInfo";
import { ConnectWallet } from "@/components/Wallet/ConnectWallet";
import { ThemeToggle } from "@/components/Common/ThemeToggle";
import { ToastViewport } from "@/components/Common/ToastViewport";
import { AppNav } from "@/components/Common/AppNav";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Blockchain Voting System",
  description: "Decentralized voting system built on Polygon",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastProvider>
          <TxProvider>
            <Web3Provider>
              <div className="min-h-screen">
                <header className="sticky top-0 z-50">
                  <div className="glass border-b border-slate-200/60">
                    <div className="container-app">
                      <div className="flex h-16 items-center justify-between">
                        <div className="flex items-center gap-6">
                          <Link href="/" className="group inline-flex items-center gap-2">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white shadow-sm">
                              VS
                            </span>
                            <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                              Blockchain Voting
                            </span>
                          </Link>

                          <AppNav />
                        </div>

                        <div className="flex items-center gap-3">
                          <ThemeToggle />
                          <ConnectWallet />
                        </div>
                      </div>
                    </div>
                  </div>
                </header>

                <ToastViewport />

                <main className="container-app py-8 page-enter">
                  <WalletInfo />
                  {children}
                </main>
              </div>
            </Web3Provider>
          </TxProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
