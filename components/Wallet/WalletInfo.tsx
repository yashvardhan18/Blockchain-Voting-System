"use client";

import React from "react";
import { useWeb3 } from "@/contexts/Web3Context";
import { getNetworkId, NETWORK_LABELS } from "@/lib/constants";
import { useToasts } from "@/contexts/ToastContext";

export const WalletInfo: React.FC = () => {
  const { account, isConnected, chainId, disconnectWallet, switchNetwork, checkNetwork } = useWeb3();
  const expectedChainId = getNetworkId();
  const { push } = useToasts();

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const handleSwitchNetwork = async () => {
    try {
      await switchNetwork();
      await checkNetwork();
    } catch (error: any) {
      push({
        type: "error",
        title: "Network switch failed",
        message: error?.message || "Unable to switch network.",
        ttlMs: 7000,
      });
    }
  };

  if (!isConnected || !account) {
    return null;
  }

  const isCorrectNetwork = chainId === expectedChainId;

  return (
    <div className="card card-hover p-4 sm:p-5 mb-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="pill">Connected</span>
            <span className="pill">Chain ID: {chainId ?? "—"}</span>
          </div>
          <p className="mt-2 text-sm text-slate-600">Connected Wallet</p>
          <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">{formatAddress(account)}</p>
          {!isCorrectNetwork && (
            <p className="mt-2 text-sm text-rose-700">
              Wrong network. Please switch to {NETWORK_LABELS[expectedChainId] || `chainId ${expectedChainId}`}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {!isCorrectNetwork && (
            <button
              onClick={handleSwitchNetwork}
              className="btn-secondary"
            >
              Switch Network
            </button>
          )}
          <button
            onClick={disconnectWallet}
            className="btn-danger"
          >
            Disconnect
          </button>
        </div>
      </div>
    </div>
  );
};
