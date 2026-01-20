"use client";

import React, { useEffect, useState } from "react";
import { useWeb3 } from "@/contexts/Web3Context";
import { useAdmin } from "@/hooks/useAdmin";
import { RegisterVoter } from "./RegisterVoter";
import { AddCandidate } from "./AddCandidate";
import { ConnectWallet } from "../Wallet/ConnectWallet";
import { Loading } from "../Common/Loading";
import { useToasts } from "@/contexts/ToastContext";
import { clearVotingWindow, formatMmSs, getVotingState, setVotingWindowMs } from "@/lib/utils/votingSession";

export const AdminDashboard: React.FC = () => {
  const { isConnected } = useWeb3();
  const { isAdmin, loading } = useAdmin();
  const { push } = useToasts();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((x) => x + 1), 250);
    return () => clearInterval(id);
  }, []);

  const voting = getVotingState();

  if (!isConnected) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="heading">Admin dashboard</h1>
          <p className="subheading">Manage voters and candidates. Admin wallet required.</p>
        </div>
        <div className="card card-hover p-6 text-center">
          <p className="text-slate-600 mb-4">Please connect your wallet to access the admin dashboard</p>
          <ConnectWallet />
        </div>
      </div>
    );
  }

  if (loading) {
    return <Loading />;
  }

  if (!isAdmin) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="heading">Admin dashboard</h1>
          <p className="subheading">Manage voters and candidates. Admin wallet required.</p>
        </div>
        <div className="alert-danger">
          You are not authorized to access this page. Only the contract admin can access this dashboard.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading">Admin dashboard</h1>
        <p className="subheading">Register voters and add candidates on-chain.</p>
      </div>

      <div className="card card-hover p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Voting window</h2>
            <p className="subheading">Start a 1-minute session before revealing the winner.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {voting.endAt ? (
              <span className="pill">
                {voting.isActive ? `Ends in ${formatMmSs(voting.remainingMs)}` : "Voting ended"}
              </span>
            ) : (
              <span className="pill">Not started</span>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            className="btn-primary"
            onClick={() => {
              const endAt = setVotingWindowMs(60_000);
              push({
                type: "success",
                title: "Voting started",
                message: "1 minute countdown started.",
                ttlMs: 4500,
                action: { label: "Go to Vote", href: "/" },
              });
              setTick((x) => x + (endAt ? 1 : 0));
            }}
          >
            Start 60s
          </button>
          <button
            className="btn-secondary"
            onClick={() => {
              const endAt = setVotingWindowMs(60_000);
              push({ type: "info", title: "Voting restarted", message: "Reset to a fresh 60 seconds." });
              setTick((x) => x + (endAt ? 1 : 0));
            }}
          >
            Reset 60s
          </button>
          <button
            className="btn-secondary"
            onClick={() => {
              clearVotingWindow();
              push({ type: "info", title: "Voting window cleared", message: "Timer removed (local only)." });
              setTick((x) => x + 1);
            }}
          >
            Clear
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RegisterVoter />
        <AddCandidate />
      </div>
    </div>
  );
};
