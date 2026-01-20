"use client";

import React, { useState } from "react";
import { ErrorMessage } from "../Common/ErrorMessage";
import Link from "next/link";
import { useWeb3 } from "@/contexts/Web3Context";
import { useToasts } from "@/contexts/ToastContext";
import { useTxHistory } from "@/contexts/TxContext";
import { useContract } from "@/hooks/useContract";
import { isValidAddress } from "@/lib/utils/validation";
import { parseContractError } from "@/lib/utils/errors";
import { buildTxDebugString, logTxError } from "@/lib/utils/txDebug";
import { getContractAddress, getNetworkId } from "@/lib/constants";

export const RegisterVoter: React.FC = () => {
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [lastHash, setLastHash] = useState<string | null>(null);
  const { chainId, account } = useWeb3();
  const { push } = useToasts();
  const { addTx, markConfirmed, markFailed } = useTxHistory();
  const contract = useContract();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    setLastHash(null);

    try {
      const voterAddress = address;
      if (!isValidAddress(voterAddress)) {
        setError("Invalid address format");
        push({ type: "error", title: "Invalid address", message: "Please enter a valid 0x address." });
        return;
      }

      if (!contract) {
        setError("Wallet not connected or contract not configured");
        push({
          type: "warning",
          title: "Connect wallet",
          message: "Please connect MetaMask to submit this transaction.",
          ttlMs: 7000,
        });
        return;
      }

      const contractAddress = getContractAddress();
      const expectedChainId = getNetworkId();
      let adminAddress: string | null = null;
      try {
        adminAddress = (await contract.admin()) as string;
      } catch (e) {
        // This usually means wrong contract address / wrong network / RPC/provider issue.
        const debug = buildTxDebugString(
          {
            action: "register_voter:admin_read",
            chainId,
            expectedChainId,
            account,
            contractAddress,
            adminAddress: null,
            input: { voterAddress },
          },
          e
        );
        logTxError(
          { action: "register_voter:admin_read", chainId, expectedChainId, account, contractAddress, input: { voterAddress } },
          e
        );
        setError("Contract call failed. Check contract address + network.");
        push({
          type: "error",
          title: "Failed to register voter",
          message: "Contract call failed. Click Copy debug and share it.",
          ttlMs: 9000,
          action: {
            label: "Copy debug",
            onClick: async () => {
              try {
                await navigator.clipboard.writeText(debug);
                push({ type: "success", title: "Copied", message: "Debug copied to clipboard." });
              } catch {
                push({ type: "error", title: "Copy failed", message: "Could not copy debug. Open console for details." });
              }
            },
          },
        });
        return;
      }

      // Make the real requirement explicit: only the contract admin can register voters.
      if (account && adminAddress && adminAddress.toLowerCase() !== account.toLowerCase()) {
        const msg = `Admin only. Connected wallet (${account}) is not contract admin (${adminAddress}).`;
        setError(msg);
        push({
          type: "error",
          title: "Unauthorized",
          message: msg,
          ttlMs: 10000,
        });
        return;
      }

      // Fast UX guard: if voter is already registered, don't even try to send a tx.
      const alreadyRegistered = await contract.isRegistered(voterAddress);
      if (alreadyRegistered) {
        const msg = "Voter is already registered.";
        setError(msg);
        push({ type: "info", title: "No action needed", message: msg, ttlMs: 6000 });
        return;
      }

      // Preflight to get a clean revert reason (Unauthorized / AlreadyRegistered / etc.)
      await contract.registerVoter.staticCall(voterAddress);

      const tx = await contract.registerVoter(voterAddress);
      const hash = tx.hash as string | undefined;
      setSuccess(true);
      setAddress("");
      if (hash) setLastHash(hash);
      if (hash) {
        addTx({
          hash,
          chainId: chainId ?? NaN,
          action: "register_voter",
          title: "Voter registered",
          description: voterAddress,
          status: "submitted",
          meta: { voterAddress },
        });
      }
      push({
        type: "success",
        title: "Transaction submitted",
        message: "Waiting for confirmation…",
        ttlMs: 5000,
        action: { label: "Open Activity", href: "/transactions" },
      });

      await tx.wait();
      if (hash) markConfirmed(hash);
      push({
        type: "success",
        title: "Voter registered",
        message: "Confirmed on-chain.",
        ttlMs: 5000,
        action: { label: "Open Activity", href: "/transactions" },
      });
    } catch (err: any) {
      const errorMsg = parseContractError(err) || "Failed to register voter";
      logTxError(
        {
          action: "register_voter",
          chainId,
          expectedChainId: getNetworkId(),
          account,
          contractAddress: getContractAddress(),
          adminAddress: null,
          input: { voterAddress: address },
        },
        err
      );
      const debug = buildTxDebugString(
        {
          action: "register_voter",
          chainId,
          expectedChainId: getNetworkId(),
          account,
          contractAddress: getContractAddress(),
          adminAddress: null,
          input: { voterAddress: address },
        },
        err
      );
      setError(errorMsg);
      if (err?.transaction?.hash) {
        markFailed(err.transaction.hash, errorMsg);
      }
      push({
        type: "error",
        title: "Failed to register voter",
        message: errorMsg,
        ttlMs: 9000,
        action: {
          label: "Copy debug",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(debug);
              push({ type: "success", title: "Copied", message: "Debug copied to clipboard." });
            } catch {
              push({ type: "error", title: "Copy failed", message: "Could not copy debug. Open console for details." });
            }
          },
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card card-hover p-6">
      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Register voter</h2>
      <p className="subheading">Add a wallet address to the eligible voter list.</p>
      
      {error && <ErrorMessage message={error} onDismiss={() => setError(null)} />}
      
      {success && (
        <div className="alert-success mt-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>Voter registered. Transaction submitted.</span>
            <div className="flex flex-wrap gap-2">
              {lastHash && (
                <span className="pill font-mono">{lastHash.slice(0, 10)}…{lastHash.slice(-8)}</span>
              )}
              <Link href="/transactions" className="btn-secondary !px-3 !py-1.5 text-xs">
                View Activity
              </Link>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label htmlFor="address" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
            Voter Address
          </label>
          <input
            type="text"
            id="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="0x..."
            className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-400 dark:border-slate-800/60 dark:bg-slate-900/40 dark:text-slate-100 dark:placeholder:text-slate-400"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full"
        >
          {loading ? "Registering..." : "Register Voter"}
        </button>
      </form>
    </div>
  );
};
