"use client";

import React, { useState, useEffect } from "react";
import { useWeb3 } from "@/contexts/Web3Context";
import { useContract } from "@/hooks/useContract";
import { useVoterStatus } from "@/hooks/useVoterStatus";
import { CandidateCard } from "./CandidateCard";
import { Loading } from "../Common/Loading";
import { ErrorMessage } from "../Common/ErrorMessage";
import axios from "axios";
import { getNetworkId, NETWORK_LABELS } from "@/lib/constants";
import { useToasts } from "@/contexts/ToastContext";
import { useTxHistory } from "@/contexts/TxContext";
import { formatMmSs, getVotingState } from "@/lib/utils/votingSession";
import Link from "next/link";
import { parseContractError } from "@/lib/utils/errors";

interface Candidate {
  id: number;
  name: string;
  voteCount: number;
}

export const VotingInterface: React.FC = () => {
  const { account, isConnected, chainId } = useWeb3();
  const contract = useContract();
  const { status, loading: statusLoading, refetch: refetchStatus } = useVoterStatus();
  const expectedChainId = getNetworkId();
  const { push } = useToasts();
  const { addTx, markConfirmed, markFailed } = useTxHistory();
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [voting, setVoting] = useState(false);
  const [winner, setWinner] = useState<Candidate | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    fetchCandidates();
    // Winner is revealed on Results page via button; don't auto-fetch here.
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTick((x) => x + 1), 250);
    return () => clearInterval(id);
  }, []);

  const fetchCandidates = async () => {
    try {
      const response = await axios.get("/api/candidates");
      setCandidates(response.data.candidates);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to fetch candidates");
    } finally {
      setLoading(false);
    }
  };

  const votingState = getVotingState();
  const votingActive = votingState.endAt ? votingState.isActive : true; // if no timer set, allow voting
  const votingEnded = Boolean(votingState.endAt && !votingState.isActive);

  const handleVote = async (candidateId: number) => {
    if (votingEnded) {
      push({
        type: "warning",
        title: "Voting ended",
        message: "The voting window has ended. Please view results.",
        ttlMs: 7000,
        action: { label: "Go to Results", href: "/results" },
      });
      return;
    }
    if (!contract || !account || !isConnected) {
      push({ type: "info", title: "Connect wallet", message: "Please connect your wallet first." });
      return;
    }

    if (!status?.isRegistered) {
      push({
        type: "warning",
        title: "Not registered",
        message: "You are not registered as a voter. Please contact the admin.",
        ttlMs: 6500,
      });
      return;
    }

    if (status.hasVoted) {
      push({ type: "info", title: "Already voted", message: "You have already voted." });
      return;
    }

    setVoting(true);
    setError(null);

    try {
      const tx = await contract.vote(candidateId);
      addTx({
        hash: tx.hash,
        chainId: chainId ?? NaN,
        action: "vote",
        title: "Vote submitted",
        description: `Candidate #${candidateId}`,
        status: "submitted",
        meta: { candidateId },
      });
      push({
        type: "info",
        title: "Transaction submitted",
        message: "Waiting for confirmation…",
        ttlMs: 5500,
        action: { label: "Open Activity", href: "/transactions" },
      });
      await tx.wait();
      markConfirmed(tx.hash);
      
      // Refresh data
      await fetchCandidates();
      await refetchStatus();
      
      push({
        type: "success",
        title: "Vote confirmed",
        message: "Your vote is now recorded on-chain.",
        ttlMs: 5500,
        action: { label: "View results", href: "/results" },
      });
    } catch (err: any) {
      console.error("Error voting:", err);
      const errorMessage = parseContractError(err) || "Failed to submit vote";
      setError(errorMessage);
      if (err?.transaction?.hash) {
        markFailed(err.transaction.hash, errorMessage);
      }
      push({
        type: "error",
        title: "Vote failed",
        message: errorMessage,
        ttlMs: 8000,
        action: { label: "Open Activity", href: "/transactions" },
      });
    } finally {
      setVoting(false);
    }
  };

  if (loading || statusLoading) {
    return <Loading />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="heading">Vote securely</h1>
          <p className="subheading">Cast your vote on-chain with transparency and verifiable results.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="pill">
            Network: {NETWORK_LABELS[expectedChainId] || `chainId ${expectedChainId}`}
          </span>
          <span className="pill">Chain ID: {chainId ?? "—"}</span>
          {votingState.endAt && (
            <span className="pill">
              {votingState.isActive ? `Voting ends in ${formatMmSs(votingState.remainingMs)}` : "Voting ended"}
            </span>
          )}
          <span className="pill">Status: {isConnected ? "Connected" : "Not connected"}</span>
        </div>
      </div>

      {error && <ErrorMessage message={error} onDismiss={() => setError(null)} />}

      {!isConnected && (
        <div className="alert-info">
          Please connect your wallet to vote
        </div>
      )}

      {isConnected && votingEnded && (
        <div className="alert-warn">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>Voting has ended. No more votes can be cast in this session.</span>
            <Link href="/results" className="btn-secondary !px-3 !py-1.5 text-xs">
              View Results
            </Link>
          </div>
        </div>
      )}

      {isConnected && status && (
        <div className="mb-6">
          {!status.isRegistered && (
            <div className="alert-warn">
              You are not registered as a voter. Please contact the admin to register.
            </div>
          )}
          {status.isRegistered && status.hasVoted && (
            <div className="alert-success">
              ✓ You have already voted. Thank you for participating!
            </div>
          )}
        </div>
      )}

      {candidates.length === 0 ? (
        <div className="card p-6">
          <p className="text-sm text-slate-700 dark:text-slate-200">
          No candidates available yet. Please check back later.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {candidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              id={candidate.id}
              name={candidate.name}
              voteCount={candidate.voteCount}
              onVote={handleVote}
              disabled={voting || !isConnected || !status?.isRegistered || status?.hasVoted || votingEnded}
              isWinner={Boolean(winner && winner.voteCount > 0 && winner.id === candidate.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
