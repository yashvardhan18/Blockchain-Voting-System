"use client";

import React, { useState } from "react";
import { ErrorMessage } from "../Common/ErrorMessage";
import Link from "next/link";
import { useWeb3 } from "@/contexts/Web3Context";
import { useToasts } from "@/contexts/ToastContext";
import { useTxHistory } from "@/contexts/TxContext";
import { useContract } from "@/hooks/useContract";
import { validateCandidateName } from "@/lib/utils/validation";
import { parseContractError } from "@/lib/utils/errors";
import { buildTxDebugString, logTxError } from "@/lib/utils/txDebug";
import { getContractAddress, getNetworkId } from "@/lib/constants";

export const AddCandidate: React.FC = () => {
  const [name, setName] = useState("");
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
      const candidateName = name.trim();
      const validation = validateCandidateName(candidateName);
      if (!validation.valid) {
        setError(validation.error || "Invalid candidate name");
        push({ type: "error", title: "Invalid candidate name", message: validation.error || "" });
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
        const debug = buildTxDebugString(
          {
            action: "add_candidate:admin_read",
            chainId,
            expectedChainId,
            account,
            contractAddress,
            adminAddress: null,
            input: { candidateName },
          },
          e
        );
        logTxError({ action: "add_candidate:admin_read", chainId, expectedChainId, account, contractAddress, input: { candidateName } }, e);
        setError("Contract call failed. Check contract address + network.");
        push({
          type: "error",
          title: "Failed to add candidate",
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

      if (account && adminAddress && adminAddress.toLowerCase() !== account.toLowerCase()) {
        const msg = `Admin only. Connected wallet (${account}) is not contract admin (${adminAddress}).`;
        setError(msg);
        push({ type: "error", title: "Unauthorized", message: msg, ttlMs: 10000 });
        return;
      }

      // Preflight to get a clean revert reason (Unauthorized / NameRequired / etc.)
      await contract.addCandidate.staticCall(candidateName);

      const tx = await contract.addCandidate(candidateName);
      const hash = tx.hash as string | undefined;
      setSuccess(true);
      setName("");
      if (hash) setLastHash(hash);
      if (hash) {
        addTx({
          hash,
          chainId: chainId ?? NaN,
          action: "add_candidate",
          title: "Candidate added",
          description: candidateName,
          status: "submitted",
          meta: { candidateName },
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
        title: "Candidate added",
        message: "Confirmed on-chain.",
        ttlMs: 5000,
        action: { label: "Open Activity", href: "/transactions" },
      });
    } catch (err: any) {
      const errorMsg = parseContractError(err) || "Failed to add candidate";
      logTxError(
        {
          action: "add_candidate",
          chainId,
          expectedChainId: getNetworkId(),
          account,
          contractAddress: getContractAddress(),
          adminAddress: null,
          input: { candidateName: name },
        },
        err
      );
      const debug = buildTxDebugString(
        {
          action: "add_candidate",
          chainId,
          expectedChainId: getNetworkId(),
          account,
          contractAddress: getContractAddress(),
          adminAddress: null,
          input: { candidateName: name },
        },
        err
      );
      setError(errorMsg);
      if (err?.transaction?.hash) {
        markFailed(err.transaction.hash, errorMsg);
      }
      push({
        type: "error",
        title: "Failed to add candidate",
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
      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Add candidate</h2>
      <p className="subheading">Create a new candidate entry on-chain.</p>
      
      {error && <ErrorMessage message={error} onDismiss={() => setError(null)} />}
      
      {success && (
        <div className="alert-success mt-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>Candidate added. Transaction submitted.</span>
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
          <label htmlFor="name" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
            Candidate Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter candidate name"
            className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-400 dark:border-slate-800/60 dark:bg-slate-900/40 dark:text-slate-100 dark:placeholder:text-slate-400"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full"
        >
          {loading ? "Adding..." : "Add Candidate"}
        </button>
      </form>
    </div>
  );
};
